(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const gsap = window.gsap;

  function reveal(element) {
    if (!gsap || reducedMotion.matches) return;
    gsap.fromTo(element, {y: 8, opacity: .72}, {
      y: 0, opacity: 1, duration: .28, ease: "power2.out",
      overwrite: true, clearProps: "opacity,transform"
    });
  }

  const navigation = document.querySelector(".nav-disclosure");
  navigation.addEventListener("keydown", event => {
    if (event.key !== "Escape" || !navigation.open) return;
    navigation.open = false;
    navigation.querySelector("summary").focus();
  });
  navigation.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (!link) return;
    navigation.open = false;
    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;
    section.tabIndex = -1;
    requestAnimationFrame(() => section.focus({preventScroll: true}));
  });
  document.addEventListener("pointerdown", event => {
    if (navigation.open && !navigation.contains(event.target)) navigation.open = false;
  });

  const parts = [...document.querySelectorAll(".anat-list li")];
  parts.forEach((part, index) => {
    const button = document.createElement("button");
    const caption = part.querySelector("p");
    button.type = "button";
    caption.id = `part-${index + 1}`;
    button.setAttribute("aria-controls", caption.id);
    button.setAttribute("aria-expanded", String(index === 0));
    button.append(part.querySelector("span"), part.querySelector("b"));
    part.prepend(button);
    caption.hidden = index !== 0;
    button.addEventListener("click", () => {
      const willOpen = caption.hidden;
      for (const item of parts) {
        item.querySelector("p").hidden = true;
        item.querySelector("button").setAttribute("aria-expanded", "false");
      }
      caption.hidden = !willOpen;
      button.setAttribute("aria-expanded", String(willOpen));
      if (willOpen) reveal(caption);
    });
  });

  const mission = document.querySelector(".mission");
  const phaseNav = mission.querySelector(".mission-jump");
  const phaseImage = mission.querySelector(".ms-img");
  const phaseCaption = mission.querySelector(".ms-tag");
  const phases = [...mission.querySelectorAll(".phase")];
  const scenes = ["hangar", "tessera-exploded", "cape", "tessera-orbit", "tessera-orbit", "thor-sky", "thor-sky", "thor-reentry"];
  let activePhase = -1;

  const phaseButtons = phases.map((phase, index) => {
    const button = document.createElement("button");
    const number = document.createElement("span");
    const title = document.createElement("span");
    button.type = "button";
    number.textContent = String(index + 1).padStart(2, "0");
    title.textContent = phase.querySelector("h3").textContent.trim();
    phase.id = `mission-phase-${index + 1}`;
    button.setAttribute("aria-controls", phase.id);
    button.append(number, title);
    button.addEventListener("click", () => selectPhase(index));
    phaseNav.append(button);
    return button;
  });

  function selectPhase(index) {
    if (activePhase === index) return;
    if (activePhase >= 0) phaseButtons[activePhase].removeAttribute("aria-current");
    for (const [phaseIndex, phase] of phases.entries()) phase.hidden = phaseIndex !== index;
    phaseButtons[index].setAttribute("aria-current", "step");
    const label = `${String(index + 1).padStart(2, "0")} / ${String(phases.length).padStart(2, "0")} · ${phases[index].querySelector("h3").textContent}`;
    phaseCaption.textContent = label;
    const image = new URL(index === 0 ? "./media/hangar.webp" : `../v2img/${scenes[index]}.webp`, document.baseURI).href;
    if (activePhase >= 0) reveal(phases[index]);
    activePhase = index;

    if (image === phaseImage.src) return;
    const pending = new Image();
    pending.src = image;
    pending.decode().then(() => {
      if (index !== activePhase) return;
      phaseImage.src = image;
      if (gsap && !reducedMotion.matches) {
        gsap.fromTo(phaseImage, {opacity: .8}, {
          opacity: 1, duration: .36, ease: "power2.out", overwrite: true, clearProps: "opacity"
        });
      }
    }).catch(() => {
      if (index === activePhase) phaseCaption.textContent = `${label} · Image unavailable`;
    });
  }

  phaseNav.hidden = false;
  selectPhase(0);

  const applications = document.querySelector(".apps-list");
  const cases = [...applications.querySelectorAll("details")];
  const pills = document.createElement("div");
  pills.className = "use-case-pills";
  pills.setAttribute("role", "group");
  pills.setAttribute("aria-label", "Microgravity use cases");
  const panels = cases.map((entry, index) => {
    const label = entry.querySelector("summary span:last-child").textContent.trim();
    const panel = entry.querySelector(".app-copy");
    const heading = document.createElement("h3");
    const button = document.createElement("button");
    heading.textContent = label;
    panel.prepend(heading);
    panel.id = `use-case-${index + 1}`;
    panel.hidden = index !== 0;
    button.type = "button";
    button.textContent = label;
    button.setAttribute("aria-controls", panel.id);
    button.setAttribute("aria-pressed", String(index === 0));
    pills.append(button);
    return {button, panel};
  });

  panels.forEach(({button, panel}, index) => {
    button.addEventListener("click", () => {
      if (button.getAttribute("aria-pressed") === "true") return;
      for (const [panelIndex, entry] of panels.entries()) {
        entry.button.setAttribute("aria-pressed", String(panelIndex === index));
        entry.panel.hidden = panelIndex !== index;
      }
      reveal(panel);
    });
  });
  applications.replaceChildren(pills, ...panels.map(({panel}) => panel));

  document.querySelectorAll(".qa details").forEach(item => {
    item.addEventListener("toggle", () => {
      if (item.open) reveal(item.querySelector("p"));
    });
  });
})();
