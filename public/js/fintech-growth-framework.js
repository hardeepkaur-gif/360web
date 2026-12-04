(() => {
  "use strict";

  if (!window.location.pathname.includes("/fintech-marketing-agency")) {
    return;
  }

  const FINTECH_GROWTH_STEPS = [
    {
      num: "01",
      title: "Discover",
      subtitle: "",
      paragraphs: [
        "We audit your site, ad accounts and competitors, review the rules that apply to your products and, where possible, talk to your best customers about what nearly stopped them from signing up.",
      ],
      image: "/assets/images/fintech-growth-discover.webp",
      alt: "Marketing team auditing a fintech market, competitors, and the current sign-up funnel.",
      points: [],
    },
    {
      num: "02",
      title: "Position",
      subtitle: "",
      paragraphs: [
        "We define who you sell to and why they should pick you over competitors that promise lower fees and faster transfers.",
      ],
      image: "/assets/images/fintech-growth-position.webp",
      alt: "Audience and search intent research to position a fintech brand around trust and clarity.",
      points: [],
    },
    {
      num: "03",
      title: "Plan",
      subtitle: "",
      paragraphs: [
        "Before you spend your money, you get a channel plan, budget split, compliance checkpoints and 90-day targets.",
      ],
      image: "/assets/images/fintech-growth-plan.webp",
      alt: "Planning a fintech marketing roadmap with channel priorities, budgets, and compliance review steps.",
      points: [],
    },
    {
      num: "04",
      title: "Launch",
      subtitle: "",
      paragraphs: [
        "Campaigns, content and tracking go live. Your compliance team signs off on anything customer-facing.",
      ],
      image: "/assets/images/fintech-growth-launch.webp",
      alt: "Fintech paid search and content campaigns launching after compliance approval.",
      points: [],
    },
    {
      num: "05",
      title: "Measure",
      subtitle: "",
      paragraphs: [
        "From the first week, you get live dashboard reports: CAC, activation and funded accounts.",
      ],
      image: "/assets/images/fintech-growth-measure.webp",
      alt: "Fintech marketing performance tracking with CAC, activation, and funded account reporting.",
      points: [],
    },
    {
      num: "06",
      title: "Scale",
      subtitle: "",
      paragraphs: [
        "Money spent on those channels that are paying back and other extra channels stop. Then we give the winners time to compound instead of switching tactics every quarter.",
      ],
      image: "/assets/images/healthcare-growth-continuous-growth.webp?v=20260721w",
      alt: "Ongoing fintech campaign refinement and scaling of the channels that produce funded accounts.",
      points: [],
    },
  ];

  const ROOT = "#fintech-growth-framework";
  let activeStepIndex = 0;
  let initialized = false;

  function renderParagraphs(container, paragraphs) {
    if (!container) return;

    const blocks = Array.isArray(paragraphs) ? paragraphs.filter(Boolean) : [];
    container.innerHTML = blocks
      .map((paragraph) => `<p>${paragraph}</p>`)
      .join("");
    container.style.display = blocks.length ? "" : "none";
  }

  function showFintechGrowthStep(stepIndex) {
    const idx = Math.max(
      0,
      Math.min(FINTECH_GROWTH_STEPS.length - 1, stepIndex | 0),
    );
    const step = FINTECH_GROWTH_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < FINTECH_GROWTH_STEPS.length; i += 1) {
      const circ = document.getElementById(`fintechCirc${i}`);
      const num = document.getElementById(`fintechNum${i}`);
      const short = document.getElementById(`fintechShort${i}`);
      const glow = document.getElementById(`fintechGlow${i}`);
      const label = document.getElementById(`fintechLabel${i}`);
      const node = document.getElementById(`fintechProcStep${i}`);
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

    const circ = document.getElementById(`fintechCirc${idx}`);
    const num = document.getElementById(`fintechNum${idx}`);
    const short = document.getElementById(`fintechShort${idx}`);
    const glow = document.getElementById(`fintechGlow${idx}`);
    const label = document.getElementById(`fintechLabel${idx}`);
    const node = document.getElementById(`fintechProcStep${idx}`);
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

    const desc = document.getElementById("fintechProcDesc");
    const descNum = document.getElementById("fintechProcDescNum");
    const descTitle = document.getElementById("fintechProcDescTitle");
    const descSub = document.getElementById("fintechProcDescSub");
    const descText = document.getElementById("fintechProcDescText");
    const descPts = document.getElementById("fintechProcDescPts");
    const descImg = document.getElementById("fintechProcDescImg");
    const descTag = document.getElementById("fintechProcDescTag");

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
    renderParagraphs(descText, step.paragraphs);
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
      descImg.src = step.image;
      descImg.alt = step.alt || `${step.title} step visual`;
    }
    if (descTag) descTag.textContent = `Step ${step.num} · ${step.title}`;

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot, dotIdx) => {
      dot.classList.toggle("is-active", dotIdx === idx);
    });
  }

  function initFintechGrowthFramework() {
    if (!document.getElementById("fintechProcDesc")) {
      return false;
    }

    document.querySelectorAll(`${ROOT} [data-fintech-step]`).forEach((node) => {
      if (node.dataset.fintechBound === "1") return;
      node.dataset.fintechBound = "1";

      const activate = () => {
        const step = Number.parseInt(
          node.getAttribute("data-fintech-step") || "0",
          10,
        );
        showFintechGrowthStep(step);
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
      if (dot.dataset.fintechBound === "1") return;
      dot.dataset.fintechBound = "1";

      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
        showFintechGrowthStep(step);
      });
    });

    if (!initialized) {
      showFintechGrowthStep(activeStepIndex);
      initialized = true;
    }

    return true;
  }

  function bootFintechGrowthFramework() {
    if (initFintechGrowthFramework()) return;

    document.addEventListener("DOMContentLoaded", initFintechGrowthFramework, {
      once: true,
    });
    window.addEventListener("load", initFintechGrowthFramework, { once: true });
  }

  bootFintechGrowthFramework();
})();
