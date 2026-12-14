"use client";

import { CopilotChat, CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

import { DemoFrame } from "@/components/demo-frame";

import { GENUI_RUNTIME_URL, VariantDemo } from "../../_shared/variant-demo";
import { ComponentPreview } from "./component-preview";
import { CATALOG_PAGES } from "./pages";

/**
 * One standard-catalog component sub-page. The sub-pages publish no code, so
 * the agent runs on the Standard catalog page's "Use it as it is" line
 * (standardUI as the provider's generativeUI; harness glue: runtimeUrl) and is
 * asked to draw this page's component. "Doc preview" is the page's own
 * preview sample, drawn offline (harness).
 */
export function ComponentDemo({ slug }: { slug: string }) {
  const page = CATALOG_PAGES.find((p) => p.slug === slug);
  const name = page?.name ?? slug;
  return (
    <DemoFrame parentPath={`/generative-ui/components/standard-catalog/${slug}`} subtitle={`standardUI · ${name}`}>
      <VariantDemo
        variants={[
          {
            id: "agent",
            label: `Agent draws ${name}`,
            note: page?.description,
            render: () => (
              <CopilotKitProvider runtimeUrl={GENUI_RUNTIME_URL} generativeUI={{ ui: standardUI }}>
                <CopilotChat />
              </CopilotKitProvider>
            ),
          },
          {
            id: "preview",
            label: "Doc preview (offline)",
            note: `The ${name} page's preview sample, drawn by the installed standardUI with no model.`,
            render: () => (
              <div className="h-full overflow-y-auto p-4">
                <ComponentPreview slug={slug} runtimeUrl={GENUI_RUNTIME_URL} />
              </div>
            ),
          },
        ]}
      />
    </DemoFrame>
  );
}
