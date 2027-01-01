/* Opens and closes a <details> drop-down smoothly instead of snapping. */

const running = new WeakMap<HTMLDetailsElement, Animation>();

export function glide(details: HTMLDetailsElement) {
  const summary = details.querySelector("summary");
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!summary || !details.animate || still) {
    details.open = !details.open;
    return;
  }

  // Start from wherever it is now, even halfway through the last click.
  const from = details.offsetHeight;
  const opening = !details.open || details.classList.contains("closing");
  running.get(details)?.cancel();

  details.classList.toggle("closing", !opening);
  if (opening) details.open = true;
  const to = opening
    ? details.offsetHeight
    : summary.offsetHeight + details.offsetHeight - details.clientHeight;

  const animation = details.animate(
    { height: [`${from}px`, `${to}px`], overflow: ["hidden", "hidden"] },
    {
      duration: Math.min(520, 260 + Math.abs(to - from) * 0.2),
      easing: "cubic-bezier(0.3, 0.7, 0.2, 1)",
    }
  );
  running.set(details, animation);
  animation.onfinish = () => {
    if (!opening) details.open = false;
    details.classList.remove("closing");
    running.delete(details);
  };
}
