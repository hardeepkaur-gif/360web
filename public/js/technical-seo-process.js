(() => {
  "use strict";

  if (!window.location.pathname.includes("/services/technical-seo-services"))
    return;

  const ROOT = "#tech-seo-process";
  const TECH_SEO_PROCESS_STEPS = [
    {
      num: "01",
      title: "Diagnose",
      subtitle: "",
      text: "We crawl your website and analyse your Search Console, analytics, and server data. The goal is to identify the underlying problems, such as a blocked template or a faulty redirect rule.",
      image: "/assets/images/technical-seo-process-diagnose.webp",
      alt: "Technical SEO diagnose stage crawling the site and reviewing Search Console",
      points: [],
      short: "DIAG",
      label: "Diagnose",
    },
    {
      num: "02",
      title: "Prioritise",
      subtitle: "",
      text: "Issues are prioritised based on business impact and effort required to solve them. A noindex tag in your service pages takes precedence over warnings. You get an easy-to-understand plan on how to fix and why.",
      image: "/assets/images/technical-seo-process-prioritise.webp",
      alt: "Technical SEO prioritisation ranking fixes by business impact",
      points: [],
      short: "RANK",
      label: "Prioritise",
    },
    {
      num: "03",
      title: "Implement",
      subtitle: "",
      text: "Our developer fixes the issue on your website and works alongside your developer. We test changes before release so nothing messes up your live pages.",
      image: "/assets/images/technical-seo-process-implement.webp",
      alt: "Technical SEO implementation with developers testing fixes before release",
      points: [],
      short: "FIX",
      label: "Implement",
    },
    {
      num: "04",
      title: "Verify and Monitor",
      subtitle: "",
      text: "Once the site is live, we recrawl the website and verify Google can crawl the pages and monitor the indexing, speed, and traffic on Google Search Console.",
      image: "/assets/images/technical-seo-process-verify.webp",
      alt: "Technical SEO verification monitoring indexing, speed and traffic",
      points: [],
      short: "VERIFY",
      label: "Verify",
    },
  ];

  let activeStepIndex = 0;
  let initialized = false;

  function showTechSeoProcessStep(stepIndex) {
    const idx = Math.max(
      0,
      Math.min(TECH_SEO_PROCESS_STEPS.length - 1, stepIndex | 0),
    );
    const step = TECH_SEO_PROCESS_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < TECH_SEO_PROCESS_STEPS.length; i += 1) {
      const circ = document.getElementById(`techSeoCirc${i}`);
      const num = document.getElementById(`techSeoNum${i}`);
      const short = document.getElementById(`techSeoShort${i}`);
      const glow = document.getElementById(`techSeoGlow${i}`);
      const label = document.getElementById(`techSeoLabel${i}`);
      const node = document.getElementById(`techSeoStep${i}`);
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

    const circ = document.getElementById(`techSeoCirc${idx}`);
    const num = document.getElementById(`techSeoNum${idx}`);
    const short = document.getElementById(`techSeoShort${idx}`);
    const glow = document.getElementById(`techSeoGlow${idx}`);
    const label = document.getElementById(`techSeoLabel${idx}`);
    const node = document.getElementById(`techSeoStep${idx}`);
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

    const desc = document.getElementById("techSeoProcDesc");
    const descNum = document.getElementById("techSeoProcDescNum");
    const descTitle = document.getElementById("techSeoProcDescTitle");
    const descSub = document.getElementById("techSeoProcDescSub");
    const descText = document.getElementById("techSeoProcDescText");
    const descPts = document.getElementById("techSeoProcDescPts");
    const descImg = document.getElementById("techSeoProcDescImg");
    const descTag = document.getElementById("techSeoProcDescTag");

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
    if (descTag)
      descTag.textContent = `Step ${step.num} · ${step.label || step.title}`;

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot, dotIdx) => {
      dot.classList.toggle("is-active", dotIdx === idx);
    });
  }

  function initTechSeoProcess() {
    if (!document.getElementById("techSeoProcDesc")) return false;

    document.querySelectorAll(`${ROOT} [data-tech-seo-step]`).forEach((node) => {
      if (node.dataset.techSeoBound === "1") return;
      node.dataset.techSeoBound = "1";

      const activate = () => {
        const step = Number.parseInt(
          node.getAttribute("data-tech-seo-step") || "0",
          10,
        );
        showTechSeoProcessStep(step);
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
      if (dot.dataset.techSeoBound === "1") return;
      dot.dataset.techSeoBound = "1";

      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
        showTechSeoProcessStep(step);
      });
    });

    if (!initialized) {
      showTechSeoProcessStep(activeStepIndex);
      initialized = true;
    }

    return true;
  }

  function bootTechSeoProcess() {
    if (initTechSeoProcess()) return;

    document.addEventListener("DOMContentLoaded", initTechSeoProcess, {
      once: true,
    });
    window.addEventListener("load", () => {
      initTechSeoProcess();
      setTimeout(initTechSeoProcess, 0);
      setTimeout(initTechSeoProcess, 300);
      setTimeout(initTechSeoProcess, 1000);
    });
  }

  bootTechSeoProcess();
})();
