"use client";
import { useEffect } from "react";
import { animate, createScope, createTimeline, onScroll, stagger } from "animejs";
import { createDrawable } from "animejs/svg";

type El = HTMLElement;
const all = <T extends Element = El>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];

/** Every animation here is scrubbed by the scroll position; nothing plays on its own. */
export function Motion() {
  useEffect(() => {
    const scope = createScope({
      mediaQueries: { still: "(prefers-reduced-motion: reduce)", wide: "(min-width: 1000px)" },
    }).add((self) => {
      const { still, wide } = self!.matches;
      if (still) return;
      const linear = { ease: "linear" as const };

      animate(".bar-progress", { scaleX: [0, 1], ...linear, autoplay: onScroll({ target: "main", enter: "top top", leave: "bottom bottom", sync: true }) });

      // Hero: the three layers of a page drop into place and become a working site.
      const hero = createTimeline({
        defaults: { ease: "inOutQuad" },
        autoplay: onScroll({ target: ".hero", enter: "top top", leave: "bottom bottom", sync: 0.6 }),
      });
      const gap = wide ? 8.5 : 8;
      hero
        .add(".iso", { rotateX: [54, 0], rotateZ: [-34, 0], scale: [0.82, 1], translateY: [wide ? "5.5em" : "4.5em", "0em"], duration: 620 }, 0)
        .add(".plane-css", { translateZ: [`${gap}em`, "0.05em"], duration: 420 }, 60)
        .add(".plane-js", { translateZ: [`${gap * 2}em`, "0.1em"], duration: 480 }, 220)
        .add(".plane-js", { "--glass": [0.72, 0], duration: 300 }, 380)
        .add(".tab", { opacity: [1, 0], duration: 120 }, 580)
        .add(".plane-html .box", { opacity: [1, 0], duration: 120 }, 600)
        .add(".layers li", { opacity: [0.75, 1], "--fill": [0, 1], duration: 200, delay: stagger(190) }, 60)
        .add(".sun-disc", { translateY: [46, 0], duration: 260 }, 600)
        .add(".cursor", { translateX: ["9em", "0em"], translateY: ["7em", "0em"], opacity: [0, 1], duration: 200 }, 640)
        .add(".mini-btn", { scale: [1, 0.92, 1], duration: 90 }, 845)
        .add(".toast", { opacity: [0, 1], translateY: ["1.5em", "0em"], duration: 90 }, 885)
        .add({ duration: 25 }, 975);

      // About: the lattice shutters swing open on the certificate.
      const view = { target: ".window", enter: "bottom top", leave: wide ? "20% top" : "center center", sync: 0.5 };
      animate(".shutter-l", { rotateY: [0, -97], ease: "inOutSine", autoplay: onScroll({ ...view, enter: "70% top" }) });
      animate(".shutter-r", { rotateY: [0, 97], ease: "inOutSine", autoplay: onScroll({ ...view, enter: "70% top" }) });
      animate(".recess img", { scale: [1.12, 1], ...linear, autoplay: onScroll(view) });

      // Skills: each word lights up as it is reached.
      for (const li of all(".skill-words li:not(.learning)")) {
        animate(li, { opacity: [0.25, 1], ...linear, autoplay: onScroll({ target: li, enter: "95% top", leave: "75% top", sync: 0.4 }) });
      }

      // Ground changes: lattice triangles rise out of the next colour.
      for (const t of all<SVGElement>(".teeth")) {
        animate(t.querySelectorAll("path"), {
          scaleY: [0, 1],
          ...linear,
          delay: stagger(60, { from: "center" }),
          autoplay: onScroll({ target: t.parentElement!, enter: "bottom top", leave: "45% top", sync: 0.3 }),
        });
      }

      // Project names are uncovered in reading direction.
      for (const el of all(".wipe")) {
        animate(el, { "--cover": [100, 0], ...linear, autoplay: onScroll({ target: el, enter: "95% top", leave: "62% top", sync: 0.4 }) });
      }

      // Projects: the pinned screen follows the text beside it.
      if (wide) {
        for (const story of all(".story")) {
          const steps = all(".step", story);
          all(".frame", story).forEach((frame, i) => {
            const step = steps[i];
            if (i > 0) {
              animate(frame, { "--cut": [100, 0], ease: "inOutQuad", autoplay: onScroll({ target: step, enter: "88% top", leave: "52% top", sync: 0.35 }) });
            }
            const tall = Number(frame.dataset.tall);
            if (tall) {
              animate(frame.querySelector("img")!, {
                translateY: ["0%", `${-tall}%`],
                ...linear,
                autoplay: onScroll({ target: step, enter: i ? "50% top" : "35% top", leave: "20% bottom", sync: 0.5 }),
              });
            }
          });
        }
      } else {
        // The app screens read right to left, so wide ones pan that way; tall ones scroll.
        for (const box of all(".inline-shot:not(.is-phone)")) {
          const img = box.querySelector("img")!;
          const wideShot = box.classList.contains("is-wide");
          const over = wideShot ? 1 - box.offsetWidth / img.offsetWidth : 1 - box.offsetHeight / img.offsetHeight;
          if (over <= 0.01) continue;
          animate(img, {
            ...(wideShot ? { translateX: ["0%", `${over * 100}%`] } : { translateY: ["0%", `${-over * 100}%`] }),
            ...linear,
            autoplay: onScroll({ target: box, enter: "80% top", leave: "10% top", sync: 0.4 }),
          });
        }
      }

      // Services: each thing is drawn while you reach it.
      for (const card of all(".service")) {
        animate(createDrawable(card.querySelectorAll<SVGPathElement>(".art path")), {
          draw: ["0 0", "0 1"],
          ease: "inOutQuad",
          delay: stagger(140),
          autoplay: onScroll({ target: card, enter: "92% top", leave: "48% top", sync: 0.4 }),
        });
      }

      // Contact: the details slide into line, always whole so they can be read or tapped.
      const from = document.documentElement.dir === "rtl" ? 1 : -1;
      for (const row of all(".reach > div")) {
        animate(row, { translateX: [`${from * 4}rem`, "0rem"], ease: "outQuad", autoplay: onScroll({ target: ".reach", enter: "bottom top", leave: "65% top", sync: 0.4 }) });
      }
    });
    return () => scope.revert();
  }, []);
  return null;
}
