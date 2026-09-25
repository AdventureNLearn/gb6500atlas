import raw from "./deck-slides.json";

const slides = raw as Record<string, string[][]>;

export function deckSlides(href: string): string[][] | undefined {
  return slides[href];
}
