import { Layout } from "@/components/Layout";
import { Toaster } from "@/components/ui/sonner";
import { VehicleProvider } from "@/context/VehicleContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/Home"));
const VehiclesPage = lazy(() => import("@/pages/Vehicles"));
const BuyerFormPage = lazy(() => import("@/pages/BuyerForm"));
const SafetyPage = lazy(() => import("@/pages/Safety"));
const AboutPage = lazy(() => import("@/pages/About"));

function PageLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ backgroundColor: "#0f0f1e" }}
    >
      <div className="flex flex-col items-center gap-4">
        <div
          className="w-12 h-12 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: "#FFD700", borderTopColor: "transparent" }}
        />
        <span
          className="text-sm tracking-widest uppercase"
          style={{ color: "rgba(255,215,0,0.6)" }}
        >
          Loading...
        </span>
      </div>
    </div>
  );
}

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const vehiclesRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/vehicles",
  component: VehiclesPage,
});
const buyerFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/buyer-form",
  component: BuyerFormPage,
});
const safetyRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/safety",
  component: SafetyPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  vehiclesRoute,
  buyerFormRoute,
  safetyRoute,
  aboutRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <VehicleProvider>
        <RouterProvider router={router} />
        <Toaster position="top-right" richColors />
      </VehicleProvider>
    </QueryClientProvider>
  );
}
