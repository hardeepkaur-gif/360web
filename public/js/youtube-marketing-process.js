(() => {
  "use strict";

  if (!window.location.pathname.includes("/services/youtube-marketing-agency")) return;
  if (!document.getElementById("procDesc")) return;

  const YOUTUBE_PROCESS_STEPS = [
    {
      num: "01",
      title: "Audit and Tracking Setup",
      subtitle: "",
      text: "First, we look at your channel, your ad account and any videos you already have. Conversion tracking gets fixed before a penny goes on ads, because guessing what worked is expensive.",
      image: "/assets/images/youtube-process-audit-tracking.webp",
      alt: "Team reviewing audit dashboards and project tracking setup on multiple monitors.",
      points: [],
    },
    {
      num: "02",
      title: "Scripts, Production and Approval",
      subtitle: "",
      text: "Every script starts with the problem your customer is trying to solve. You sign off the script, then the rough cut. Our team films it, or works from footage you already have.",
      image: "/assets/images/youtube-process-production-approval.webp",
      alt: "Video editor reviewing a rough cut with script approval checklist and studio gear.",
      points: [],
    },
    {
      num: "03",
      title: "Test Launch",
      subtitle: "",
      text: "We start with a small budget and several versions of each ad. Different hooks and audiences run side by side, and the numbers soon show which ones deserve more money.",
      image: "/assets/images/youtube-process-test-launch.webp",
      alt: "Marketer reviewing YouTube Ads test launch performance and A/B ad versions on a laptop.",
      points: [],
    },
    {
      num: "04",
      title: "Review, Refine and Scale",
      subtitle: "",
      text: "Once a month, we go through the results with you. Weak ads get switched off. Budget follows whatever is bringing in enquiries.",
      image: "/assets/images/youtube-process-refine-scale.webp",
      alt: "Team reviewing campaign performance dashboards to refine ads and scale winners.",
      points: [],
    },
  ];

  function bindYoutubeProcess() {
    window.activateStep = function activateStep(stepIndex) {
      const idx = Math.max(0, Math.min(YOUTUBE_PROCESS_STEPS.length - 1, stepIndex | 0));
      const step = YOUTUBE_PROCESS_STEPS[idx];

      for (let i = 0; i < YOUTUBE_PROCESS_STEPS.length; i += 1) {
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

      document.querySelectorAll("#youtube-process .pn-dot").forEach((dot, dotIdx) => {
        dot.classList.toggle("is-active", dotIdx === idx);
      });
    };
    requestAnimationFrame(() => window.activateStep(0));
  }

  bindYoutubeProcess();

  document.querySelectorAll("#youtube-process .pn-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      const step = Number.parseInt(dot.getAttribute("data-step") || "0", 10);
      window.activateStep(step);
    });
  });

  window.addEventListener("load", () => {
    setTimeout(bindYoutubeProcess, 0);
  });
})();
