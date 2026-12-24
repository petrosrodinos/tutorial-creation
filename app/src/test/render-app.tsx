import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import type { ReactElement } from "react";
import { MemoryRouter, Route, Routes as RouterRoutes } from "react-router-dom";
import HomePage from "@/pages/home";
import LessonPage from "@/pages/lesson";
import { Routes } from "@/routes/routes";

/** Renders the tutorial pages at an address, as the app does, without the lazy loading. */
export const renderAt = (address: string) =>
  render(
    <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
      <MemoryRouter initialEntries={[address]}>
        <RouterRoutes>
          <Route path={Routes.home} element={<HomePage />} />
          <Route path={Routes.lessons.detail} element={<LessonPage />} />
        </RouterRoutes>
      </MemoryRouter>
    </QueryClientProvider>,
  );

export const renderAlone = (element: ReactElement) => render(element);
