/* Grows a project card into its pop-up, or shrinks the pop-up back into a card.
   An empty panel holding a copy of the card changes size between the two, so
   no text gets stretched, and the real pop-up fades in once it is full size. */

const OPEN_MS = 520;
const CLOSE_MS = 400;

/** Starts the animation and returns how long it takes in milliseconds. */
export function morph(card: HTMLElement | null, modal: HTMLElement, opening: boolean): number {
  const panel = modal.querySelector<HTMLElement>(".modal-card");
  const backdrop = modal.querySelector<HTMLElement>(".modal-backdrop");
  if (!panel || !backdrop || !panel.animate) return 0;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return 0;

  const ms = opening ? OPEN_MS : CLOSE_MS;
  const play = (el: HTMLElement, frames: Keyframe[], easing = "linear") =>
    el.animate(opening ? frames : [...frames].reverse().map(flipOffset), {
      duration: ms,
      easing,
      fill: opening ? "backwards" : "forwards",
    });

  play(backdrop, [{ opacity: 0 }, { opacity: 1 }]);

  const from = card?.getBoundingClientRect();
  if (!card || !from || from.bottom < 0 || from.top > window.innerHeight) {
    // The card is off screen, so there is nowhere to grow from.
    play(panel, [{ opacity: 0, transform: "scale(0.97)" }, { opacity: 1, transform: "none" }]);
    return ms;
  }

  // Measure it at rest, not partway through sliding in.
  panel.getAnimations().forEach(a => a.finish());
  modal.querySelectorAll(".modal-leaving").forEach(old => old.remove());
  const to = panel.getBoundingClientRect();
  const size = (r: DOMRect, radius: string) => ({
    left: `${r.left}px`,
    top: `${r.top}px`,
    width: `${r.width}px`,
    height: `${r.height}px`,
    borderRadius: radius,
  });

  const shell = document.createElement("div");
  shell.className = "modal-shell";
  shell.setAttribute("aria-hidden", "true");
  const copy = card.cloneNode(true) as HTMLElement;
  copy.removeAttribute("tabindex");
  copy.removeAttribute("role");
  copy.style.opacity = "";
  if (card.matches(":hover, :focus-visible")) copy.classList.add("show-skills");
  shell.appendChild(copy);
  modal.appendChild(shell);

  card.style.opacity = "0";
  play(
    shell,
    [size(from, "16px"), size(to, getComputedStyle(panel).borderRadius)],
    opening ? "cubic-bezier(0.2, 0.8, 0.2, 1)" : "cubic-bezier(0.5, 0, 0.2, 1)"
  );
  // Written start to end for opening; closing plays the list backwards.
  play(copy, opening
    ? [{ opacity: 1 }, { opacity: 0, offset: 0.6 }, { opacity: 0 }]
    : [{ opacity: 1 }, { opacity: 1, offset: 0.45 }, { opacity: 0, offset: 0.85 }, { opacity: 0 }]);
  play(panel, [
    { opacity: 0, transform: "none" },
    { opacity: 0, transform: "none", offset: opening ? 0.45 : 0.7 },
    { opacity: 1, transform: "none" },
  ]);

  window.setTimeout(() => {
    card.style.opacity = "";
    // When closing, the shell leaves together with the pop-up.
    if (opening) shell.remove();
  }, ms);
  return ms;
}

function flipOffset(frame: Keyframe): Keyframe {
  return typeof frame.offset === "number" ? { ...frame, offset: 1 - frame.offset } : frame;
}
