import type { FC, ReactNode } from "react";

interface SiteFooterProps {
  /** Trusted HTML from the course content: plain text with links to sources. */
  creditsHtml?: string;
  children?: ReactNode;
}

export const SiteFooter: FC<SiteFooterProps> = ({ creditsHtml = "", children }) => (
  <footer className="bg-stage py-7 text-on-stage">
    <div className="page-container flex flex-wrap items-center justify-between gap-x-7 gap-y-4">
      {children}
      <small className="flex-[1_1_100%] text-sm text-on-stage-soft [&_a]:text-on-stage [&_a]:underline">
        The narration is an AI-generated voice. <span dangerouslySetInnerHTML={{ __html: creditsHtml }} />
      </small>
    </div>
  </footer>
);
