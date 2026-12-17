(() => {
  "use strict";

  if (!window.location.pathname.includes("/services/content-strategy-agency")) return;
  if (!document.getElementById("procDesc")) return;

  const STEPS = [
    {
      num: "01",
      title: "Discovery Call",
      subtitle: "",
      text: "This happens once you've signed up, after the free session. Goals and sign-off get agreed here, and Analytics access helps if you can share it.",
      image: "/assets/images/content-strategy-process-discovery-call.webp",
      alt: "Video discovery call with a strategist agreeing content goals.",
      points: [],
    },
    {
      num: "02",
      title: "Research and Audit",
      subtitle: "",
      text: "Your sales or front-desk team usually knows what buyers ask, so we start there. Then we map competitor gaps and check how AI tools describe your market.",
      image: "/assets/images/content-strategy-process-research-audit.webp",
      alt: "Laptop dashboard showing customer insights, competitor analysis and AI search review.",
      points: [],
    },
    {
      num: "03",
      title: "Strategy Build and Handover",
      subtitle: "",
      text: "We write up the plan, then run a handover workshop where your team works through the first 30 days with us.",
      image: "/assets/images/content-strategy-process-handover.webp",
      alt: "Video handover workshop walking through the content plan and first 30 days.",
      points: [],
    },
    {
      num: "04",
      title: "Quarterly Review",
      subtitle: "",
      text: "Launched a new service or changed direction? Every three months, we check the roadmap against your KPIs and update it to match.",
      image: "/assets/images/content-strategy-process-quarterly-review.webp",
      alt: "Review board with charts, notes and a large REVIEW heading.",
      points: [],
    },
  ];

  function bindProcess() {
    window.activateStep = function activateStep(stepIndex) {
      const idx = Math.max(0, Math.min(STEPS.length - 1, stepIndex | 0));
      const step = STEPS[idx];

      for (let i = 0; i < STEPS.length; i += 1) {
        const circ = document.getElementById(`circ${i}`);
        const num = document.getElementById(`num${i}`);
        const short = document.getElementById(`short${i}`);
        const glow = document.getElementById(`glow${i}`);
        const label = document.getElementById(`label${i}`);
        const node = document.getElementById(`step${i}`);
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

      const circ = document.getElementById(`circ${idx}`);
      const num = document.getElementById(`num${idx}`);
      const short = document.getElementById(`short${idx}`);
      const glow = document.getElementById(`glow${idx}`);
      const label = document.getElementById(`label${idx}`);
      const node = document.getElementById(`step${idx}`);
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

      const desc = document.getElementById("procDesc");
      const descNum = document.getElementById("procDescNum");
      const descTitle = document.getElementById("procDescTitle");
      const descSub = document.getElementById("procDescSub");
      const descText = document.getElementById("procDescText");
      const descPts = document.getElementById("procDescPts");
      const descImg = document.getElementById("procDescImg");
      const descTag = document.getElementById("procDescTag");

      if (desc) {
        desc.classList.remove("is-flipping");
        void desc.offsetWidth;
        desc.classList.add("is-flipping");
      }
      if (descNum) descNum.textContent = step.num;
      if (descTitle) descTitle.textContent = step.title;
      if (descSub) {
        descSub.textContent = step.subtitle || "";
        descSub.style.display = step.subtitle ? "" : "none";
      }
      if (descText) {
        descText.textContent = step.text || "";
        descText.style.display = step.text ? "" : "none";
      }
      if (descPts) {
        const points = Array.isArray(step.points) ? step.points : [];
        descPts.innerHTML = points
          .map((point) => `<div class="proc-desc__pt"><span class="proc-desc__pt-dot"></span>${point}</div>`)
          .join("");
        descPts.style.display = points.length ? "" : "none";
      }
      if (descImg && step.image) {
        descImg.src = step.image;
        descImg.alt = step.alt || `${step.title} step visual`;
      }
      if (descTag) descTag.textContent = `Step ${step.num} · ${step.title}`;

      document.querySelectorAll("#content-strategy-process .pn-dot").forEach((dot, dotIdx) => {
        dot.classList.toggle("is-active", dotIdx === idx);
      });
    };
    requestAnimationFrame(() => window.activateStep(0));
  }

  bindProcess();

  document.querySelectorAll("#content-strategy-process .pn-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
      window.activateStep(step);
    });
  });

  window.addEventListener("load", () => {
    setTimeout(bindProcess, 0);
  });
})();
