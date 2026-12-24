import type { FC, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Routes } from "@/routes/routes";

interface SiteHeaderProps {
  title: string;
  intro: string;
  /** Shows a link back to the home page. */
  showHomeLink?: boolean;
  /** Shown under the title row, such as the lesson menu. */
  children?: ReactNode;
}

export const SiteHeader: FC<SiteHeaderProps> = ({ title, intro, showHomeLink = false, children }) => (
  <header>
    <div className="page-container flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1 pt-4 pb-3">
      <h1 className="text-[23px] font-bold">{title}</h1>
      <p className="text-muted-foreground">{intro}</p>
      {showHomeLink && (
        <Link to={Routes.home} className="py-2.5 font-semibold underline underline-offset-2">
          All tutorials
        </Link>
      )}
    </div>
    {children}
  </header>
);
