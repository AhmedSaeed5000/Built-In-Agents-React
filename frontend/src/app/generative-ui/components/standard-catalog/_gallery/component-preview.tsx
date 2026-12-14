"use client";

/**
 * Harness code — NOT from the docs.
 *
 * One component sub-page's "Loading preview…" block, offline: the preview
 * samples whose `covers` names the page's component (or one of its parts,
 * e.g. PopoverTrigger), drawn by the installed `standardUI` the way the
 * gallery draws them (see gallery.tsx).
 */

import { CopilotKitProvider } from "@copilotkit/react-core/v2";
import { standardUI } from "@copilotkit/react-core/v2/generative-ui";

import { IngestSamples, PARENT, SampleCard } from "./gallery";
import { CATALOG_PAGES } from "./pages";
import { SAMPLES } from "./samples";

export function samplesOf(slug: string): number[] {
  const page = CATALOG_PAGES.find((p) => p.slug === slug);
  if (!page) return [];
  return SAMPLES.flatMap((s, i) => (s.covers.some((c) => (PARENT[c] ?? c) === page.name) ? [i] : []));
}

export function ComponentPreview({ slug, runtimeUrl }: { slug: string; runtimeUrl: string }) {
  const only = samplesOf(slug);
  return (
    // Harness: a provider of its own, so the preview's thread never mixes with a chat.
    <CopilotKitProvider runtimeUrl={runtimeUrl} generativeUI={{ ui: standardUI }} enableInspector={false}>
      <IngestSamples only={only} thread={`harness-standard-catalog-${slug}`} />
      <div className="grid gap-4" data-testid="component-preview">
        {only.length === 0 ? (
          <p className="text-sm text-slate-500">No preview sample covers this component.</p>
        ) : (
          only.map((i) => <SampleCard key={i} sample={SAMPLES[i]} index={i} />)
        )}
      </div>
    </CopilotKitProvider>
  );
}
