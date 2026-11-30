(() => {
  "use strict";

  if (!window.location.pathname.includes("/services/seo-consultancy-services"))
    return;

  const ROOT = "#seo-consultancy-process";
  const SEO_CONSULTANCY_PROCESS_STEPS = [
    {
      num: "01",
      title: "Diagnose",
      subtitle: "",
      text: "We start with your business goals, then dig into Search Console and analytics. If you need a standalone SEO audit, this is where it fits.",
      image: "/assets/images/seo-consultancy-process-diagnose.webp",
      alt: "SEO consultancy diagnose stage reviewing Search Console and analytics",
      points: [],
      short: "DIAG",
      label: "Diagnose",
    },
    {
      num: "02",
      title: "Prioritise",
      subtitle: "",
      text: "Each fix is ranked by business impact, effort and your team's capacity. We also tell you what to stop doing.",
      image: "/assets/images/seo-consultancy-process-prioritise.webp",
      alt: "SEO consultancy prioritisation ranking fixes by impact and effort",
      points: [],
      short: "RANK",
      label: "Prioritise",
    },
    {
      num: "03",
      title: "Guide Implementation",
      subtitle: "",
      text: "Your developers and writers make the changes. We answer their questions and check the work before it goes live. If you need extra hands, our in-house team can step in.",
      image: "/assets/images/seo-consultancy-process-guide.webp",
      alt: "SEO consultancy guiding developers and writers through implementation",
      points: [],
      short: "GUIDE",
      label: "Guide",
    },
    {
      num: "04",
      title: "Review and Re-plan",
      subtitle: "",
      text: "At each review, we measure results against the targets agreed at the start. Anything falling short gets replaced, and you'll hear why.",
      image: "/assets/images/seo-consultancy-process-review.webp",
      alt: "SEO consultancy review measuring results and updating the roadmap",
      points: [],
      short: "REVIEW",
      label: "Review",
    },
  ];

  let activeStepIndex = 0;
  let initialized = false;

  function showSeoConsultancyProcessStep(stepIndex) {
    const idx = Math.max(
      0,
      Math.min(SEO_CONSULTANCY_PROCESS_STEPS.length - 1, stepIndex | 0),
    );
    const step = SEO_CONSULTANCY_PROCESS_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < SEO_CONSULTANCY_PROCESS_STEPS.length; i += 1) {
      const circ = document.getElementById(`seoConsultCirc${i}`);
      const num = document.getElementById(`seoConsultNum${i}`);
      const short = document.getElementById(`seoConsultShort${i}`);
      const glow = document.getElementById(`seoConsultGlow${i}`);
      const label = document.getElementById(`seoConsultLabel${i}`);
      const node = document.getElementById(`seoConsultStep${i}`);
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

    const circ = document.getElementById(`seoConsultCirc${idx}`);
    const num = document.getElementById(`seoConsultNum${idx}`);
    const short = document.getElementById(`seoConsultShort${idx}`);
    const glow = document.getElementById(`seoConsultGlow${idx}`);
    const label = document.getElementById(`seoConsultLabel${idx}`);
    const node = document.getElementById(`seoConsultStep${idx}`);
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

    const desc = document.getElementById("seoConsultProcDesc");
    const descNum = document.getElementById("seoConsultProcDescNum");
    const descTitle = document.getElementById("seoConsultProcDescTitle");
    const descSub = document.getElementById("seoConsultProcDescSub");
    const descText = document.getElementById("seoConsultProcDescText");
    const descPts = document.getElementById("seoConsultProcDescPts");
    const descImg = document.getElementById("seoConsultProcDescImg");
    const descTag = document.getElementById("seoConsultProcDescTag");

    if (desc) {
      desc.classList.remove("is-flipping");
      void desc.offsetWidth;
      desc.classList.add("is-flipping");
    }
    if (descNum) descNum.textContent = step.num;
    if (descTitle) descTitle.textContent = step.title;
    if (descSub) {
      descSub.textContent = step.subtitle || "";
      descSub.hidden = !step.subtitle;
    }
    if (descText) {
      descText.textContent = step.text || "";
      descText.style.display = step.text ? "" : "none";
    }
    if (descPts) {
      const points = Array.isArray(step.points) ? step.points : [];
      descPts.innerHTML = points
        .map(
          (point) =>
            `<div class="proc-desc__pt"><span class="proc-desc__pt-dot"></span>${point}</div>`,
        )
        .join("");
      descPts.hidden = points.length === 0;
    }
    if (descImg && step.image) {
      if (descImg.getAttribute("src") !== step.image) {
        descImg.setAttribute("src", step.image);
      }
      descImg.alt = step.alt || `${step.title} step visual`;
    }
    if (descTag) descTag.textContent = `Step ${step.num} · ${step.label || step.title}`;

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot, dotIdx) => {
      dot.classList.toggle("is-active", dotIdx === idx);
    });
  }

  function initSeoConsultancyProcess() {
    if (!document.getElementById("seoConsultProcDesc")) return false;

    document
      .querySelectorAll(`${ROOT} [data-seo-consultancy-step]`)
      .forEach((node) => {
        if (node.dataset.seoConsultancyBound === "1") return;
        node.dataset.seoConsultancyBound = "1";

        const activate = () => {
          const step = Number.parseInt(
            node.getAttribute("data-seo-consultancy-step") || "0",
            10,
          );
          showSeoConsultancyProcessStep(step);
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

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot) => {
      if (dot.dataset.seoConsultancyBound === "1") return;
      dot.dataset.seoConsultancyBound = "1";

      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
        showSeoConsultancyProcessStep(step);
      });
    });

    if (!initialized) {
      showSeoConsultancyProcessStep(activeStepIndex);
      initialized = true;
    }

    return true;
  }

  function bootSeoConsultancyProcess() {
    if (initSeoConsultancyProcess()) return;

    document.addEventListener("DOMContentLoaded", initSeoConsultancyProcess, {
      once: true,
    });
    window.addEventListener("load", () => {
      initSeoConsultancyProcess();
      setTimeout(initSeoConsultancyProcess, 0);
      setTimeout(initSeoConsultancyProcess, 300);
      setTimeout(initSeoConsultancyProcess, 1000);
    });
  }

  bootSeoConsultancyProcess();
})();
