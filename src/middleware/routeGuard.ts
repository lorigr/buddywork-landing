import { getSession } from "next-auth/react";
import { toast } from "sonner";

const routes = [
  {
    route: /^\/client\/system(\/.*)?$/,
    authorizedRoles: ["S"],
  },
  {
    route: /^\/client\/admin(\/.*)?$/,
    authorizedRoles: ["A", "S", "M", "C"],
  },
  {
    route: /^\/client\/chat(\/.*)?$/,
    authorizedRoles: ["S"],
  },
  {
    route: /^\/client$/,
    authorizedRoles: ["A", "S", "U", "M", "N", "C"],
  },
];

const ignoreRoutes = [
  /^\/client\/login/,
  /^\/client\/signup/,
  /^\/client\/resetPassword/,
  /^\/client\/changePassword/,
  /^\/client\/verifyemail/,
  /^\/client\/error/,
  /^\/client\/404/,
  /^\/client\/privacy/,
  /^\/client\/terms_conditions/,
  /^\/client\/user_info/,
  /^\/client\/onboard/,
  /^\/cookies/,
  /^\/contact/,
];

export default async function routeGuard(path: string) {
  if (ignoreRoutes.some((r) => r.test(path))) {
    return null;
  }

  const session = await getSession();
  const userRole = (session?.user as { role?: string })?.role;

  if (!session && path != "/") {
    window.location.href = "/client/login";
    return null;
  }

  const route = routes.find((r) => r.route.test(path));
  if (route && !route.authorizedRoles.includes(userRole as string)) {
    console.log("Non hai i permessi per accedere a questa pagina");
    if (!session) {
      window.location.href = "/client/login";
      return null;
    } else {
      window.location.href = "/client";
    }
    setTimeout(() => {
      toast.error("Non hai i permessi per accedere a questa pagina");
    }, 2000);
    return null;
  }

  return null;
}
