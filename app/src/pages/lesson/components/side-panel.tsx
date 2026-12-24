import { useRef, useState, type FC } from "react";
import { Button } from "@/components/ui/button";
import type { Lesson } from "@/features/courses/interfaces/courses.interfaces";

interface SidePanelProps {
  lesson: Lesson;
}

/** A lesson has either `code` to copy or a table of `tips`. */
export const SidePanel: FC<SidePanelProps> = ({ lesson: { code, tips } }) => {
  const sourceRef = useRef<HTMLPreElement>(null);
  const [copyLabel, setCopyLabel] = useState("Copy code");

  if (tips) {
    return (
      <div>
        <h3 className="text-3xl font-bold">{tips.title}</h3>
        <p className="mt-2.5">{tips.note}</p>
        <dl className="mt-4 grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          {tips.rows.map(([term, meaning]) => (
            <div key={term} className="contents">
              <dt className="border-t py-2.5 pr-3.5 font-bold">{term}</dt>
              <dd className="border-t py-2.5 pr-3.5">{meaning}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (!code) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code.source);
      setCopyLabel("Copied");
    } catch {
      if (sourceRef.current) getSelection()?.selectAllChildren(sourceRef.current);
      setCopyLabel("Selected, press Ctrl+C");
    }
  };

  return (
    <div>
      <h3 className="text-3xl font-bold">In your code</h3>
      <p className="mt-2.5">{code.note}</p>
      <pre
        ref={sourceRef}
        className="my-3.5 overflow-x-auto rounded-md bg-stage-deep p-4 font-mono text-[14.5px] leading-[1.6] text-on-stage"
      >
        {code.source}
      </pre>
      <Button variant="line" size="touch" onClick={copy}>
        {copyLabel}
      </Button>
    </div>
  );
};
