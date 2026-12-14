import { RouteHeader } from "@/components/route-header";
import { SourceCodeGroup } from "@/components/source-code";
import { Callout, Panel, TryIt } from "@/components/ui";

import { GENUI_RUNTIME_URL } from "../../_shared/runtime-url";
import { ComponentPreview } from "./component-preview";
import { COMPONENT_PROMPTS } from "./component-prompts";
import { CATALOG_PAGES } from "./pages";

/** Notes page shared by the component sub-page routes (harness). */
export function ComponentNotes({ slug }: { slug: string }) {
  const page = CATALOG_PAGES.find((p) => p.slug === slug);
  const name = page?.name ?? slug;
  return (
    <>
      <RouteHeader path={`/generative-ui/components/standard-catalog/${slug}`} />

      <Panel title="What it demonstrates">
        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">{page?.description}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          The page has no code: a description, a live preview and a Props table. The agent runs on the
          Standard catalog page&apos;s <code>standardUI</code> provider line and is asked to draw{" "}
          <code>{name}</code> with props from that table.
        </p>
        <div className="mt-4">
          <TryIt
            prompts={COMPONENT_PROMPTS[slug] ?? []}
            expect={
              <>
                A surface with a <code>{name}</code> appears in the chat. The doc preview below shows the
                same component drawn offline.
              </>
            }
            fail="The agent answers only in text, or the surface stays empty (operation rejected)."
          />
        </div>
      </Panel>

      <Panel title="Doc preview (offline)" description="The page's preview sample, drawn by the installed standardUI.">
        <ComponentPreview slug={slug} runtimeUrl={GENUI_RUNTIME_URL} />
      </Panel>

      <Panel title="The demo">
        <SourceCodeGroup
          files={[
            { file: "frontend/src/app/generative-ui/components/standard-catalog/_gallery/component-demo.tsx" },
            { file: "frontend/src/app/generative-ui/components/standard-catalog/_gallery/component-prompts.ts" },
          ]}
          note={
            <>
              Preview samples: <code>_gallery/samples.ts</code>, read from the rendered docs on 2026-11-20; the
              page&apos;s description matched the live page on 2026-12-14.
            </>
          }
        />
      </Panel>

      <Callout tone="warn" title="Harness notes">
        <ul className="space-y-1.5">
          <li>· The page publishes no markdown and no code; its preview is drawn client-side from the docs bundle.</li>
          <li>· The prompt is the harness&apos;s; the provider line is the Standard catalog page&apos;s, as published.</li>
        </ul>
      </Callout>
    </>
  );
}
