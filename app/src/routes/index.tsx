import { lazy, Suspense } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Routes as RoutePaths } from "@/routes/routes";
import ProtectedRoute from "@/routes/protected-route";
import { PageSkeleton } from "@/components/layout/page-skeleton";
import { RoleTypes } from "@/features/user/interfaces/user.interface";

// Each page downloads when it is first opened, so the tutorials do not carry the admin code.
const HomePage = lazy(() => import("@/pages/home"));
const LessonPage = lazy(() => import("@/pages/lesson"));
const SignIn = lazy(() => import("@/pages/auth/pages/sign-in"));
const SignUp = lazy(() => import("@/pages/auth/pages/sign-up"));
const AuthLayout = lazy(() => import("@/pages/auth/layout"));
const AdminLayout = lazy(() => import("@/pages/admin/layout"));
const AdminHealthPage = lazy(() => import("@/pages/admin/pages/health"));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route
          path="/auth"
          element={
            <ProtectedRoute loggedIn={false}>
              <AuthLayout />
            </ProtectedRoute>
          }
        >
          <Route path="sign-up" element={<SignUp />} />
          <Route path="sign-in" element={<SignIn />} />
          <Route index element={<Navigate to={RoutePaths.auth.sign_in} replace />} />
        </Route>

        <Route
          path="/admin"
          element={
            <ProtectedRoute loggedIn={true} requiredRoles={[RoleTypes.ADMIN, RoleTypes.SUPER_ADMIN]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route path="health" element={<AdminHealthPage />} />
          <Route index element={<Navigate to={RoutePaths.admin.health} replace />} />
        </Route>

        <Route path={RoutePaths.home} element={<HomePage />} />
        <Route path={RoutePaths.lessons.detail} element={<LessonPage />} />

        <Route path="*" element={<Navigate to={RoutePaths.home} replace />} />
      </Routes>
    </Suspense>
  );
}
