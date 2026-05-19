import { ErrorBoundary } from "@/components/ErrorBoundary";
import { PageLoadingState } from "@/components/LoadingSpinner";
import { AdminGuard } from "@/components/admin/AdminGuard";
import { useAuth } from "@/hooks/useAuth";
import { useEnsureProfile } from "@/hooks/useBackend";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy, useEffect } from "react";

// Lazy-load pages for code splitting
const HomePage = lazy(() => import("@/pages/HomePage"));
const SearchPage = lazy(() => import("@/pages/SearchPage"));
const UploadPage = lazy(() => import("@/pages/UploadPage"));
const NotificationsPage = lazy(() => import("@/pages/NotificationsPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));

// Admin pages
const AdminLoginPage = lazy(() => import("@/pages/admin/AdminLoginPage"));
const AdminDashboardPage = lazy(
  () => import("@/pages/admin/AdminDashboardPage"),
);
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsersPage"));
const AdminVideosPage = lazy(() => import("@/pages/admin/AdminVideosPage"));
const AdminReportsPage = lazy(() => import("@/pages/admin/AdminReportsPage"));

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <ErrorBoundary>
      <Outlet />
    </ErrorBoundary>
  ),
});

// Page routes
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <HomePage />
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <SearchPage />
    </Suspense>
  ),
});

const uploadRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/upload",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <UploadPage />
    </Suspense>
  ),
});

const notificationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/notifications",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <NotificationsPage />
    </Suspense>
  ),
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <ProfilePage />
    </Suspense>
  ),
});

const profileUserRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile/$userId",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <ProfilePage />
    </Suspense>
  ),
});

// Admin routes
const adminLoginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/login",
  component: () => (
    <Suspense fallback={<PageLoadingState />}>
      <AdminLoginPage />
    </Suspense>
  ),
});

const adminDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/dashboard",
  component: () => (
    <AdminGuard>
      <Suspense fallback={<PageLoadingState />}>
        <AdminDashboardPage />
      </Suspense>
    </AdminGuard>
  ),
});

const adminUsersRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/users",
  component: () => (
    <AdminGuard>
      <Suspense fallback={<PageLoadingState />}>
        <AdminUsersPage />
      </Suspense>
    </AdminGuard>
  ),
});

const adminVideosRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/videos",
  component: () => (
    <AdminGuard>
      <Suspense fallback={<PageLoadingState />}>
        <AdminVideosPage />
      </Suspense>
    </AdminGuard>
  ),
});

const adminReportsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/reports",
  component: () => (
    <AdminGuard>
      <Suspense fallback={<PageLoadingState />}>
        <AdminReportsPage />
      </Suspense>
    </AdminGuard>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  searchRoute,
  uploadRoute,
  notificationsRoute,
  profileRoute,
  profileUserRoute,
  adminLoginRoute,
  adminDashboardRoute,
  adminUsersRoute,
  adminVideosRoute,
  adminReportsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function ProfileEnsurer() {
  const { isAuthenticated } = useAuth();
  const { mutate: ensureProfile, isPending } = useEnsureProfile();

  useEffect(() => {
    if (isAuthenticated && !isPending) {
      ensureProfile();
    }
  }, [isAuthenticated, isPending, ensureProfile]);

  return null;
}

function DarkModeInitializer() {
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    if (stored === "dark" || (!stored && prefersDark) || !stored) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);
  return null;
}

export default function App() {
  return (
    <>
      <DarkModeInitializer />
      <ProfileEnsurer />
      <RouterProvider router={router} />
    </>
  );
}
