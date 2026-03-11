import { NextResponse } from "next/server";
import posthog from "posthog-js";
import { auth } from "../configurations";

/**
 * Verifies the user ID and returns the verification response.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const isVerified = await verifyUserId(session, id);
 * if (isVerified.status !== 200) {
 *   return isVerified;
 * }
 * ```
 *
 * @param {string} user_id - The user ID to verify.
 * @returns {Object} The response of the verification:
 * - 200 if the user is verified.
 * - 401 if the user is not verified.
 */

export async function verifyUserId(
  session: any,
  user_id: string,
): Promise<NextResponse> {
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const _id = session?.user?._id.toString();
  if (!user_id) {
    return new NextResponse("Authorized", { status: 200 });
  }
  if (_id !== user_id) {
    posthog.capture("Unauthorized access", {
      user_id,
      session_id: _id,
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}

export async function verifyCompanyId(
  session: any,
  company_id: string,
): Promise<NextResponse> {
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const _id = session?.user?.company.toString();
  if (!company_id) {
    return new NextResponse("Authorized", { status: 200 });
  }
  if (_id !== company_id) {
    posthog.capture("Unauthorized access", {
      company_id,
      session_id: _id,
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}

/**
 *
 * Verifies the user email and returns the verification response.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const isVerified = await verifyUserEmail(session, email);
 * if (isVerified.status !== 200) {
 *  return isVerified;
 * }
 * ```
 *
 * @param email : The email to verify.
 * @returns : The response of the verification:
 */
export async function verifyUserEmail(
  session: any,
  email: string,
): Promise<NextResponse> {
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const _email = session?.user?.email;

  if (_email !== email) {
    posthog.capture("Unauthorized access", {
      user_id: session?.user?._id.toString(),
      session_id: session?.user?._id.toString(),
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}

/**
 * Verifies the user role and returns the verification response.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const isAdmin = await checkAdmin(session);
 * if (isAdmin.status !== 200) {
 *  return isAdmin;
 * }
 * ```
 *
 * @returns {Object} The response of the verification:
 * - 200 if the user is an admin.
 * - 401 if the user is not an admin.
 *
 */
export async function checkAdmin(session: any): Promise<NextResponse> {
  const authorizedRoles = ["A", "S", "M"];
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const role = session?.user?.role;
  console.log(role);
  if (!role || !authorizedRoles.includes(role)) {
    posthog.capture("Unauthorized access", {
      user_id: session?.user?._id.toString(),
      session_id: session?.user?._id.toString(),
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}

/**
 * Verifies the user role and returns the verification response.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const isSuperAdmin = await checkSuperAdmin(session);
 * if (isSuperAdmin.status !== 200) {
 *  return isSuperAdmin;
 * }
 * ```
 *
 * @returns {Object} The response of the verification:
 * - 200 if the user is a super admin.
 * - 401 if the user is not a super admin.
 *
 */
export async function checkSuperAdmin(session: any): Promise<NextResponse> {
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }
  const role = session?.user?.role;
  if (!role || role !== "S") {
    posthog.capture("Unauthorized access", {
      user_id: session?.user?._id.toString(),
      session_id: session?.user?._id.toString(),
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}

/**
 * Retrieves the language of the user session.
 * If the language is not available, it defaults to "it".
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const language = await getUserLanguage(session);
 * setLanguage(language);
 * ```
 * @returns A Promise that resolves to a string representing the language.
 */
export async function getUserLanguage(session: any): Promise<Language> {
  if (!session) {
    return "it";
  }
  return session?.user?.language || "it";
}

/**
 * Retrieves the user ID of the user session.
 * If the user ID is not available, it defaults to an empty string.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const userId = await getUserId(session);
 * ```
 * @returns A Promise that resolves to a string representing the user ID.
 */
export async function getUserId(session: any): Promise<string> {
  if (!session) {
    return "";
  }
  return session?.user?._id.toString();
}

/**
 *
 * Verifies if the user is authenticated and returns the verification response.
 *
 * Example:
 * ```typescript
 * const session = await auth();
 * const isAuthenticated = await userIsAuthenticated(session);
 * if (isAuthenticated.status !== 200) {
 * return isAuthenticated;
 * }
 * ```
 *
 * @returns {Object} The response of the verification:
 */
export async function userIsAuthenticated(session: any): Promise<NextResponse> {
  if (!session) {
    posthog.capture("Unauthorized access", {
      user_id: "unknown",
      session_id: "unknown",
    });
    return new NextResponse("Unauthorized", { status: 401 });
  }
  return new NextResponse("Authorized", { status: 200 });
}

/**
 *
 * Verifies if the user is an admin of the company and returns the verification response.
 *
 * Example:
 * ```typescript
 *const session = await auth();
 *const validAccess = await checkAdminCompany(session, true);
 *if (validAccess.status !== 200) {
 *    return validAccess;
 *}
 * ```
 *
 * @param session the user session
 * @param consulent if the api should accept consulent
 * @param company_id the company id
 * @returns
 */
export async function checkAdminCompany(
  session: any,
  consulent?: boolean,
  company_id?: string,
): Promise<NextResponse> {
  if (!session) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const role = session?.user?.role;
  if (!role) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const authorizedRoles = ["A", "S", "M"];
  if (consulent) {
    authorizedRoles.push("C");
  }

  if (
    company_id &&
    role !== "C" &&
    company_id !== session?.user?.company.toString()
  ) {
    posthog.capture("Unauthorized access", {
      user_id: session?.user?._id.toString(),
      session_id: session?.user?._id.toString(),
    });
    return new NextResponse("Unauthorized", { status: 401 });
  }

  if (!authorizedRoles.includes(role)) {
    posthog.capture("Unauthorized access", {
      user_id: session?.user?._id.toString(),
      session_id: session?.user?._id.toString(),
    });
    return new NextResponse("Unauthorized", { status: 401 });
  } else {
    return new NextResponse("Authorized", { status: 200 });
  }
}
