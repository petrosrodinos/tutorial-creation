export const Routes = {
  home: "/",
  lessons: {
    /** Route pattern, for the router only. */
    detail: "/lessons/:lessonId",
    byId: (lessonId: string) => `/lessons/${lessonId}`,
  },
  auth: {
    sign_in: "/auth/sign-in",
    sign_up: "/auth/sign-up",
  },
  admin: {
    health: "/admin/health",
    users: "/admin/users",
    alerts: "/admin/alerts",
  },
  dashboard: "/dashboard",
};
