/**
 * Wraps each word of a headline so its lines can rise into place one after
 * another. The words and spaces stay exactly as written; only wrappers are added.
 */
export function splitLines(root: HTMLElement) {
  if (root.dataset["split"]) return;
  root.dataset["split"] = "true";

  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);

  const words: HTMLElement[] = [];
  for (const text of texts) {
    if (text.parentElement?.closest(".sr-only")) continue;
    const fragment = document.createDocumentFragment();
    for (const part of text.data.split(/(\s+)/)) {
      if (part === "") continue;
      if (/^\s+$/.test(part)) {
        fragment.append(part);
        continue;
      }
      const outer = document.createElement("span");
      outer.className = "split-word";
      const inner = document.createElement("span");
      inner.textContent = part;
      outer.append(inner);
      fragment.append(outer);
      words.push(outer);
    }
    text.replaceWith(fragment);
  }

  let line = -1;
  let top = Number.NEGATIVE_INFINITY;
  for (const word of words) {
    const y = word.getBoundingClientRect().top;
    if (Math.abs(y - top) > 4) {
      line += 1;
      top = y;
    }
    word.style.setProperty("--line", String(line));
  }
}
