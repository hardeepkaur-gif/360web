(() => {
  "use strict";

  if (!window.location.pathname.includes("/digital-marketing-for-law-firms")) {
    return;
  }

  const LAW_STEPS = [
    {
      num: "01",
      title: "Week 1: Audit",
      tag: "Week 1 \u00b7 Audit",
      paragraphs: [
        "Site, rankings, ads, tracking and an SRA transparency check.",
      ],
      image: "/assets/images/law-firms-process-week-1-audit.webp",
      alt: "Silver gavel resting on a laptop showing a performance dashboard, surrounded by printed marketing reports and charts.",
    },
    {
      num: "02",
      title: "Week 2: Strategy",
      tag: "Week 2 \u00b7 Strategy",
      paragraphs: [
        "Priorities by practice area, budget and measurement plan.",
      ],
      image: "/assets/images/law-firms-process-week-2-strategy.webp",
      alt: "Desktop monitor showing a strategy diagram with rising arrows for research, analysis, ideas and planning, beside a desk calendar.",
    },
    {
      num: "03",
      title: "Weeks 3 to 4: Build and Launch",
      tag: "Weeks 3-4 \u00b7 Build and launch",
      paragraphs: [
        "Fixes, content and campaigns go live, with SRA review as a named checkpoint before anything publishes.",
      ],
      image: "/assets/images/law-firms-process-weeks-3-4-build-launch.webp",
      alt: "Glowing rocket illustration lifting off from an open hand with upward arrows, representing a campaign launch.",
    },
  ];

  const ROOT = "#law-firms-first-30-days";
  let activeStepIndex = 0;
  let initialized = false;

  function renderParagraphs(container, paragraphs) {
    if (!container) return;
    const blocks = Array.isArray(paragraphs) ? paragraphs.filter(Boolean) : [];
    container.innerHTML = blocks.map((p) => `<p>${p}</p>`).join("");
    container.style.display = blocks.length ? "" : "none";
  }

  function showStep(stepIndex) {
    const idx = Math.max(0, Math.min(LAW_STEPS.length - 1, stepIndex | 0));
    const step = LAW_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < LAW_STEPS.length; i += 1) {
      const circ = document.getElementById(`lawCirc${i}`);
      const num = document.getElementById(`lawNum${i}`);
      const short = document.getElementById(`lawShort${i}`);
      const glow = document.getElementById(`lawGlow${i}`);
      const label = document.getElementById(`lawLabel${i}`);
      const node = document.getElementById(`lawProcStep${i}`);
      if (!circ || !num || !short || !label) continue;
      circ.setAttribute("fill", "#fff");
      circ.setAttribute("stroke", "rgba(15,42,74,.15)");
      circ.setAttribute("stroke-width", "2");
      circ.setAttribute("r", "36");
      num.setAttribute("fill", "#0F2A4A");
      short.setAttribute("fill", "#5B6A82");
      label.setAttribute("fill", "#5B6A82");
      if (glow) glow.setAttribute("opacity", "0");
      if (node) node.classList.remove("is-active");
    }

    const circ = document.getElementById(`lawCirc${idx}`);
    const num = document.getElementById(`lawNum${idx}`);
    const short = document.getElementById(`lawShort${idx}`);
    const glow = document.getElementById(`lawGlow${idx}`);
    const label = document.getElementById(`lawLabel${idx}`);
    const node = document.getElementById(`lawProcStep${idx}`);
    if (circ && num && short && label) {
      circ.setAttribute("fill", "#FF4D3A");
      circ.setAttribute("stroke", "#FF4D3A");
      circ.setAttribute("stroke-width", "3");
      circ.setAttribute("r", "40");
      num.setAttribute("fill", "#fff");
      short.setAttribute("fill", "rgba(255,255,255,.85)");
      label.setAttribute("fill", "#FF4D3A");
      if (glow) glow.setAttribute("opacity", "1");
      if (node) node.classList.add("is-active");
    }

    const desc = document.getElementById("lawProcDesc");
    const descNum = document.getElementById("lawProcDescNum");
    const descTitle = document.getElementById("lawProcDescTitle");
    const descText = document.getElementById("lawProcDescText");
    const descImg = document.getElementById("lawProcDescImg");
    const descTag = document.getElementById("lawProcDescTag");

    if (desc) {
      desc.classList.remove("is-flipping");
      void desc.offsetWidth;
      desc.classList.add("is-flipping");
    }
    if (descNum) descNum.textContent = step.num;
    if (descTitle) descTitle.textContent = step.title;
    renderParagraphs(descText, step.paragraphs);
    if (descImg && step.image) {
      descImg.src = step.image;
      descImg.alt = step.alt || `${step.title} step visual`;
    }
    if (descTag) descTag.textContent = step.tag;
  }

  function init() {
    if (!document.getElementById("lawProcDesc")) return false;

    document.querySelectorAll(`${ROOT} [data-law-step]`).forEach((node) => {
      if (node.dataset.lawBound === "1") return;
      node.dataset.lawBound = "1";

      const activate = () => {
        showStep(Number.parseInt(node.getAttribute("data-law-step") || "0", 10));
      };

      node.addEventListener("click", activate);
      node.addEventListener("mouseenter", activate);
      node.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          activate();
        }
      });
    });

    if (!initialized) {
      showStep(activeStepIndex);
      initialized = true;
    }
    return true;
  }

  if (init()) return;
  document.addEventListener("DOMContentLoaded", init, { once: true });
  window.addEventListener("load", init, { once: true });
})();