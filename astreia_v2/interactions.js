(() => {
  const animation = window.gsap;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const mission = document.querySelector(".mission");
  const phaseNav = mission.querySelector(".mission-jump");
  const stage = mission.querySelector(".mis-stage");
  const phases = [...mission.querySelectorAll(".phase")];
  const labels = phases.map(phase => phase.querySelector("h3").textContent.trim());
  let active = -1;

  const buttons = labels.map((label, index) => {
    const button = document.createElement("button");
    const number = document.createElement("span");
    const title = document.createElement("span");
    button.type = "button";
    button.setAttribute("aria-label", `Phase ${index + 1}: ${label}`);
    number.className = "mission-jump-number";
    number.textContent = String(index + 1).padStart(2, "0");
    title.className = "mission-jump-label";
    title.textContent = label;
    button.append(number, title);
    button.addEventListener("click", () => {
      // Use the same scroll range as the existing mission animation.
      const bounds = mission.getBoundingClientRect();
      const range = Math.max(1, bounds.height - innerHeight);
      const target = scrollY + bounds.top + range * (index + .35) / phases.length;
      window.scrollTo({top: target, behavior: "instant"});
    });
    phaseNav.append(button);
    return button;
  });

  function syncPhase() {
    const next = phases.findIndex(phase => phase.classList.contains("on"));
    if (next < 0 || active === next) return;
    if (active >= 0) buttons[active].removeAttribute("aria-current");
    buttons[next].setAttribute("aria-current", "step");

    if (active >= 0 && animation && !reducedMotion.matches) {
      animation.fromTo(stage, {opacity: .72}, {
        opacity: 1, duration: .38, ease: "power2.out", overwrite: true, clearProps: "opacity"
      });
      animation.fromTo(phases[next], {y: 7}, {
        y: 0, duration: .32, ease: "power2.out", overwrite: true, clearProps: "transform"
      });
    }
    active = next;
  }

  const phaseObserver = new MutationObserver(syncPhase);
  for (const phase of phases) phaseObserver.observe(phase, {attributes: true, attributeFilter: ["class"]});
  phaseNav.hidden = false;
  syncPhase();

  function revealContent(content) {
    if (!animation || reducedMotion.matches) return;
    animation.fromTo(content, {y: 8, opacity: .55}, {
      y: 0, opacity: 1, duration: .28, ease: "power2.out", overwrite: true,
      clearProps: "opacity,transform"
    });
  }

  const useCases = document.querySelector(".apps-list");
  const entries = [...useCases.querySelectorAll("details")];
  const pills = document.createElement("div");
  pills.className = "use-case-pills";
  pills.setAttribute("role", "group");
  pills.setAttribute("aria-label", "Microgravity use cases");

  const panels = entries.map((entry, index) => {
    const label = entry.querySelector("summary span:last-child").textContent.trim();
    const panel = entry.querySelector(".app-copy");
    const heading = document.createElement("h3");
    heading.textContent = label;
    panel.prepend(heading);
    panel.id = `use-case-${index + 1}`;
    panel.hidden = index !== 0;
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-pressed", String(index === 0));
    pills.append(button);
    return {button, panel};
  });

  let activeCase = 0;
  for (const [index, {button, panel}] of panels.entries()) {
    button.addEventListener("click", () => {
      if (index === activeCase) return;
      const previous = panels[activeCase];
      animation?.killTweensOf(previous.panel);
      previous.button.setAttribute("aria-pressed", "false");
      previous.panel.hidden = true;
      button.setAttribute("aria-pressed", "true");
      panel.hidden = false;
      activeCase = index;
      revealContent(panel);
    });
  }
  useCases.replaceChildren(pills, ...panels.map(({panel}) => panel));

  if (!animation) return;

  for (const item of document.querySelectorAll(".qa details")) {
    const content = item.querySelector("p");
    item.addEventListener("toggle", () => {
      animation.killTweensOf(content);
      animation.set(content, {clearProps: "opacity,transform"});
      if (item.open) revealContent(content);
    });
  }

  const heroCopy = document.querySelector(".hero-copy");
  if (!reducedMotion.matches && heroCopy.getBoundingClientRect().bottom > 0 && scrollY < 40) {
    animation.fromTo(heroCopy.children, {y: 12}, {
      y: 0, stagger: .08, duration: .52, ease: "power3.out", clearProps: "transform"
    });
  }
})();
