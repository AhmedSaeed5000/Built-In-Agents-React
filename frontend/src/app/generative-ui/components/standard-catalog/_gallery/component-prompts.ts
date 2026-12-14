/**
 * Harness code — NOT from the docs.
 *
 * Prompts for the component sub-pages that have their own route (Part 6 of
 * the 59: Feedback and overlay + Composites, added 2026-12-14; Layout, added
 * 2026-12-14). The sub-pages
 * publish no code; each prompt asks the agent to draw the page's component
 * with props the page's Props table lists. The recorder config
 * (autorecorder/config/pages.config.ts) sends the same prompts.
 */
export const COMPONENT_PROMPTS: Record<string, string[]> = {
  // Layout (added 2026-12-14)
  box: [
    "Show a Box with direction 'row', gap 3, padding 4, a border and radius 'lg', holding a Text 'Box with border and radius' and a Badge labelled 'Beta'",
  ],
  column: [
    "Show a Column with gap 4, a border and radius 'lg' holding a Title 'Pro plan', a Text '$29 per month' and a Caption 'Billed monthly, cancel anytime'",
  ],
  row: [
    "Show a Row with justify 'spaceBetween', gap 3, padding 3 and border true, holding three Text children: 'Plan', 'Pro' and '$29/mo'",
  ],
  grid: [
    "Show a Grid with columns 3 and gap 2 holding five GridItems with padding 3 and border true, each with a Text 'Item 1' to 'Item 5', the first GridItem with span 2",
  ],
  card: [
    "Show a Card with variant 'outline' and gap 3 holding a Title 'Notifications', a Caption 'Choose how we reach you' and a CheckBox 'Email me updates'",
  ],
  flow: [
    "Show a Flow with 3 columns and gap 2 of four FlowItems with background 'surface-secondary', each holding a Text: 'Wide' with span 2, then 'One', 'Two' and 'Three'",
  ],
  carousel: [
    "Show a Carousel labelled 'Places' with 5 CarouselMediaItem slides, each with a short Caption, using these images: https://picsum.photos/seed/c1/400/300, https://picsum.photos/seed/c2/400/300, https://picsum.photos/seed/c3/400/300, https://picsum.photos/seed/c4/400/300, https://picsum.photos/seed/c5/400/300",
  ],
  spacer: [
    "Show a Column with a Text 'Above the spacer', then a Spacer with minSize 12, then a Text 'Below the spacer'",
  ],
  divider: [
    "Show a Column with a Text 'Above the line', a Divider with color 'strong' and size 2, and a Text 'Below the line'",
  ],
  tabs: [
    "Show Tabs with three tabs 'Overview', 'Specs' and 'Reviews', each opening its own Text panel with a different one-line description of a laptop",
  ],
  "pulse-indicator": [
    "Show a PulseIndicator labelled 'Live' to show the stream is live",
  ],
  "flashcard-flip": [
    "Make a FlashcardFlip flashcard: front 'Capital of France?', back 'Paris', hint 'Tap to flip'",
  ],
  popover: [
    "Show a Popover whose trigger text is 'What is A2UI?' and whose content explains A2UI in one sentence",
  ],
  modal: [
    "Show a Modal titled 'Terms' with an 'Open terms' button as the trigger and a short paragraph of terms as the content",
  ],
  "link-card": [
    "Show a LinkCard for https://docs.copilotkit.ai titled 'CopilotKit docs' with a one-line description",
  ],
  citation: [
    "Answer 'What is CopilotKit?' in one sentence and add a Citation to https://docs.copilotkit.ai titled 'CopilotKit docs'",
  ],
  "follow-up": [
    "Show a FollowUp with three follow-up questions about CopilotKit",
  ],
  "entity-card": [
    "Show an EntityCard for the Eiffel Tower with a subtitle, a 4.7 rating and a 'Visit' action",
  ],
  "image-grid": [
    "Show an ImageGrid with 2 columns of these 4 images: https://picsum.photos/seed/a/400/300, https://picsum.photos/seed/b/400/300, https://picsum.photos/seed/c/400/300, https://picsum.photos/seed/d/400/300",
  ],
};
