/**
 * Harness code — NOT from the docs.
 *
 * Prompts for the component sub-pages that have their own route (Part 6 of
 * the 59: Feedback and overlay + Composites, added 2026-12-14). The sub-pages
 * publish no code; each prompt asks the agent to draw the page's component
 * with props the page's Props table lists. The recorder config
 * (autorecorder/config/pages.config.ts) sends the same prompts.
 */
export const COMPONENT_PROMPTS: Record<string, string[]> = {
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
