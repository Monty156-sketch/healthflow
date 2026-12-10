// Access to one facility's own data (the /api/facility routes).
//
// Standing instruction: "Every backend function begins by resolving the
// caller's UserProfile, deriving the permitted facility IDs from its scope
// pair, and rejecting anything outside that list."
//
// Two deliberate choices:
// - The profile is read from the database on every request, not taken from
//   the signed access token. Deactivating someone therefore stops them on
//   their very next request, not up to 15 minutes later when the token runs
//   out, and a role change applies at once.
// - The facility is always the caller's own. No route takes a facility ID
//   from the request, so there is nothing to tamper with. Platform admins get
//   no facility data here: per the spec (Part 3, 7.5) Prima Stack Solutions enters a
//   facility only through a logged, time-limited support session (Wave 7).
import type { NextFunction, Request, Response } from "express";
import type { Role } from "@healthflow/db";
import { prisma } from "../lib/prisma.js";
import { writeAuditLog } from "../lib/audit.js";
import { asSystem, inFacility } from "../lib/tenant.js";

export interface FacilityCaller {
  userId: string;
  email: string;
  /** How the person appears in audit sentences: their staff name when linked. */
  displayName: string;
  /** What the account may do. A medical superintendent has every administrator right, so counts as FACILITY_ADMIN here. */
  role: Role;
  /** The title the account really holds. Differs from role only for a medical superintendent. */
  position: Role;
  facilityId: string;
  /** The staff record linked to this account, if any. */
  staffId: string | null;
  /** A ward roster manager works on this department's rosters only. Null means the whole facility. */
  departmentId?: string | null;
  /** Set when Prima Stack Solutions support is acting inside this facility through an open support session. */
  supportSessionId?: string;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request {
      caller?: FacilityCaller;
    }
  }
}

/** Writes that stay open on a suspended facility: a person's own data rights, reading notifications, and paying an invoice. */
/** What a facility waiting for approval, declined, or unpaid can still reach: its access status, its bills and its notices. */
const LOCKED_OK = ["/api/facility/access", "/api/facility/billing", "/api/facility/notifications"];
/** A suspended facility reaches nothing but its own status. Only Prima Stack Solutions can reinstate it. */
const SUSPENDED_ONLY = ["/api/facility/access"];

/** What full-access support may not do even inside a session: hand out access, touch personal-data rights, billing, or take a copy of everything. */
const SUPPORT_NEVER = ["/api/facility/privacy", "/api/facility/invitations", "/api/facility/billing", "/api/facility/notices/legal", "/api/facility/directorate", "/api/facility/me/"];
const SUPPORT_NEVER_READ = ["/api/facility/privacy/export", "/api/facility/me/data"];
/** Routes that hand out access to an account, which a prefix cannot name: inviting someone and issuing a reset link. */
const SUPPORT_NEVER_PATTERNS = [/^\/api\/facility\/staff\/[^/]+\/(invite|reset-link)(\/|$)/];

/**
 * Prima Stack Solutions support acting inside a facility. The platform account sends the
 * id of its own open session; the facility is the session's, never the
 * request's. Read-only sessions can read. Full sessions can also change
 * things, each change is written to the facility's own audit log, and the
 * session ends by itself after an hour.
 */
async function supportCaller(req: Request, res: Response, email: string, userId: string, sessionId: string) {
  // The caller is not inside a facility yet, so this lookup is system work.
  const s = await asSystem(() => prisma.supportSession.findFirst({
    where: { id: sessionId, platformUserEmail: email, endedAt: null, expiresAt: { gt: new Date() } },
    include: { facility: { select: { status: true } } },
  }));
  if (!s) {
    res.status(403).json({ error: "support_session_ended", message: "This support session has ended. Start another from Support access." });
    return null;
  }
  const write = !["GET", "HEAD"].includes(req.method);
  // Routing ignores letter case and repeated slashes, so the checks below must too.
  const url = req.originalUrl.split("?")[0].toLowerCase().replace(/\/{2,}/g, "/");
  if (write && s.accessLevel !== "FULL") {
    res.status(403).json({ error: "support_read_only", message: "This support session is read only. Start a full access session to make changes." });
    return null;
  }
  if ((write && (SUPPORT_NEVER.some((p) => url.startsWith(p)) || SUPPORT_NEVER_PATTERNS.some((p) => p.test(url)))) || SUPPORT_NEVER_READ.some((p) => url.startsWith(p))) {
    res.status(403).json({ error: "support_not_allowed", message: "Support access cannot do this. The facility's own administrator has to." });
    return null;
  }
  if (write) {
    res.on("finish", () => {
      if (res.statusCode < 400) {
        writeAuditLog({ facilityId: s.facilityId, actorEmail: email, action: "support_change", entityType: "SupportSession", entityId: s.id, summary: `Prima Stack Solutions support (${email}) made a change during a full access session: ${req.method} ${url.replace("/api/facility", "") || "/"}.` }).catch(() => undefined);
      }
    });
  }
  const caller: FacilityCaller = { userId, email, displayName: `Prima Stack Solutions support (${email})`, role: "FACILITY_ADMIN", position: "FACILITY_ADMIN", facilityId: s.facilityId, staffId: null, supportSessionId: s.id };
  return caller;
}

export async function requireFacilityUser(req: Request, res: Response, next: NextFunction) {
  if (!req.auth) return res.status(401).json({ error: "unauthenticated" });

  // Finding out who the caller is happens before any facility is chosen, so it is system work.
  const profile = await asSystem(() => prisma.userProfile.findUnique({
    where: { id: req.auth!.sub },
    select: {
      id: true,
      userEmail: true,
      role: true,
      scopeType: true,
      facilityId: true,
      active: true,
      staffId: true,
      departmentId: true,
      staff: { select: { fullName: true } },
      facility: { select: { status: true } },
    },
  }));

  if (!profile || !profile.active) {
    return res.status(401).json({ error: "session_ended" });
  }
  const sessionHeader = req.header("x-support-session");
  if (sessionHeader && profile.role === "PLATFORM_ADMIN") {
    const c = await supportCaller(req, res, profile.userEmail, profile.id, sessionHeader);
    if (!c) return;
    req.caller = c;
    return inFacility(c.facilityId, next);
  }
  if (profile.scopeType !== "FACILITY" || !profile.facilityId) {
    return res.status(403).json({ error: "no_facility_access" });
  }

  const st = profile.facility?.status;
  if ((st === "PENDING" || st === "DECLINED" || st === "LAPSED") && !LOCKED_OK.some((p) => req.originalUrl.startsWith(p))) {
    const m = { PENDING: ["pending_approval", "This facility is waiting for Prima Stack Solutions to approve it. We will email you when it is open."], DECLINED: ["declined", "This registration was not approved. Call Prima Stack Solutions on 055 457 1800."], LAPSED: ["payment_required", "Access is paused until the bill is paid."] }[st];
    return res.status(402).json({ error: m[0], message: m[1] });
  }

  if (st === "SUSPENDED" && !SUSPENDED_ONLY.some((p) => req.originalUrl.startsWith(p))) {
    return res.status(402).json({ error: "suspended", message: "This facility's account is suspended. Contact Prima Stack Solutions on 055 457 1800." });
  }

  req.caller = {
    userId: profile.id,
    email: profile.userEmail,
    displayName: profile.staff?.fullName ?? profile.userEmail,
    role: profile.role === "MEDICAL_SUPERINTENDENT" ? "FACILITY_ADMIN" : profile.role,
    position: profile.role,
    facilityId: profile.facilityId,
    staffId: profile.staffId,
    departmentId: profile.role === "FACILITY_ADMIN" || profile.role === "MEDICAL_SUPERINTENDENT" || profile.role === "NURSING_MANAGER" ? null : profile.departmentId,
  };
  inFacility(profile.facilityId, next);
}

export function allowRoles(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.caller || !roles.includes(req.caller.role)) {
      return res.status(403).json({ error: "forbidden" });
    }
    next();
  };
}

/** Who may look at the facility's people and set-up. */
export const READ_ROLES: Role[] = ["FACILITY_ADMIN", "NURSING_MANAGER", "ROSTER_MANAGER", "SUPERVISOR"];
/** Who may change them. */
export const ADMIN_ROLES: Role[] = ["FACILITY_ADMIN"];

/** The caller, for handlers that run after requireFacilityUser. */
export function caller(req: Request): FacilityCaller {
  if (!req.caller) throw new Error("requireFacilityUser must run before this handler");
  return req.caller;
}
