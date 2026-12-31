import type { Passage } from "@/lib/search";

/** Sent to a project's picture to open its "Look inside" view. */
export const OPEN_INSIDE = "portfolio:open-inside";

/** Resolves once the element has stopped moving, however the browser chose to scroll. */
function settled(el: HTMLElement) {
  return new Promise<void>((resolve) => {
    const start = performance.now();
    let last = NaN;
    let still = 0;
    const check = () => {
      const { top } = el.getBoundingClientRect();
      still = Math.abs(top - last) < 0.5 ? still + 1 : 0;
      last = top;
      if (still > 8 || performance.now() - start > 3000) resolve();
      else requestAnimationFrame(check);
    };
    requestAnimationFrame(check);
  });
}

/** Scrolls to a passage and closes a lens around it for a moment. */
export async function showOnPage({ target, inside }: Passage) {
  const copy = document.getElementById(target);
  if (!copy) return;
  const picture = inside ? document.getElementById(`inside-${inside}`) : null;
  const pinned = picture && getComputedStyle(picture).position === "sticky";
  const subject = picture ?? copy;

  // Opened before scrolling, because the picture can grow to fit its text.
  if (inside) {
    window.dispatchEvent(new CustomEvent(OPEN_INSIDE, { detail: inside }));
    await new Promise((done) => requestAnimationFrame(done));
  }

  const place = pinned ? copy : subject;
  const tall = place.offsetHeight > window.innerHeight * 0.8;
  place.scrollIntoView({ block: tall ? "start" : "center" });
  await settled(place);

  subject.tabIndex = -1;
  subject.focus({ preventScroll: true });

  const box = (subject.querySelector<HTMLElement>("[data-spot]") ?? subject).getBoundingClientRect();
  document.querySelector(".spotlight")?.remove();
  const ring = document.createElement("div");
  ring.className = "spotlight";
  ring.setAttribute("aria-hidden", "true");
  Object.assign(ring.style, {
    left: `${box.left - 20}px`,
    top: `${box.top - 20}px`,
    width: `${box.width + 40}px`,
    height: `${box.height + 40}px`,
  });
  ring.addEventListener("animationend", () => ring.remove());
  document.body.append(ring);
}
