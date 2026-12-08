(() => {
  "use strict";

  if (!window.location.pathname.includes("/ecommerce-digital-marketing-agency")) {
    return;
  }

  const ECOM_STEPS = [
    {
      num: "01",
      title: "Search Intent Research",
      tag: "Step 01 · Research",
      paragraphs: [
        "We analyse your market, competitors, and current performance as well as map what people search while browsing and comparing with keyword research, then match each search to the page that should answer it.",
      ],
      image: "/assets/images/ecommerce-process-search-intent-research.webp",
      alt: "Laptop showing keyword research for running shoes search intent, with charts, a magnifying glass and a research checklist.",
    },
    {
      num: "02",
      title: "Product & Category Optimisation",
      tag: "Step 02 · Optimise",
      paragraphs: [
        "By improving titles, descriptions, imagery, internal linking and structured data, your most important product and category pages that deserve to rank become easier to find.",
      ],
      image: "/assets/images/ecommerce-process-product-category-optimisation.webp",
      alt: "Laptop showing an optimised e-commerce product grid beside a Product and Category Optimisation checklist and growth chart.",
    },
    {
      num: "03",
      title: "Website & Conversion Optimisation",
      tag: "Step 03 · Website",
      paragraphs: [
        "We refine site speed, mobile layout, and trust signals to create the right e-commerce website platform and structure that not only drive traffic but also convert and keep visitors engaged.",
      ],
      image: "/assets/images/ecommerce-process-website-conversion-optimisation.webp",
      alt: "Desktop and mobile store views beside a website and conversion optimisation checklist covering site speed, trust signals and checkout.",
    },
    {
      num: "04",
      title: "Shopping & Paid Campaigns",
      tag: "Step 04 · Campaigns",
      paragraphs: [
        "Our team designs Shopping, search and paid social campaigns to prioritise profitable products, attract new customers and make every ad spend count.",
      ],
      image: "/assets/images/ecommerce-process-shopping-paid-campaigns.webp",
      alt: "Online store on a laptop with Google Ads, Google Shopping and Meta Ads icons, a growth chart and paid campaign checklist.",
    },
    {
      num: "05",
      title: "Analytics & Tracking",
      tag: "Step 05 · Analytics",
      paragraphs: [
        "We set up and monitor accurate tracking of purchases, revenue, and key shopping events across GA4 and your advertising platforms. Our reporting also accounts for returns, discounts, and delivery costs, giving you a clearer picture of your actual profit.",
      ],
      image: "/assets/images/ecommerce-process-analytics-tracking.webp",
      alt: "Person reviewing an analytics dashboard with charts and reports on a laptop for e-commerce tracking.",
    },
    {
      num: "06",
      title: "Review and Scale",
      tag: "Step 06 · Scale",
      paragraphs: [
        "We review performance monthly, reallocate budget to the strongest activity that actually drives sales and plan the next round of testing.",
      ],
      image: "/assets/images/ecommerce-process-review-and-scale.webp",
      alt: "Laptop showing a customer satisfaction feedback form used to review performance and plan the next round of testing.",
    },
  ];

  const ROOT = "#ecommerce-search-to-sales";
  let activeStepIndex = 0;
  let initialized = false;

  function renderParagraphs(container, paragraphs) {
    if (!container) return;
    const blocks = Array.isArray(paragraphs) ? paragraphs.filter(Boolean) : [];
    container.innerHTML = blocks.map((p) => `<p>${p}</p>`).join("");
    container.style.display = blocks.length ? "" : "none";
  }

  function showStep(stepIndex) {
    const idx = Math.max(0, Math.min(ECOM_STEPS.length - 1, stepIndex | 0));
    const step = ECOM_STEPS[idx];
    activeStepIndex = idx;

    for (let i = 0; i < ECOM_STEPS.length; i += 1) {
      const circ = document.getElementById(`ecomCirc${i}`);
      const num = document.getElementById(`ecomNum${i}`);
      const short = document.getElementById(`ecomShort${i}`);
      const glow = document.getElementById(`ecomGlow${i}`);
      const label = document.getElementById(`ecomLabel${i}`);
      const node = document.getElementById(`ecomProcStep${i}`);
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

    const circ = document.getElementById(`ecomCirc${idx}`);
    const num = document.getElementById(`ecomNum${idx}`);
    const short = document.getElementById(`ecomShort${idx}`);
    const glow = document.getElementById(`ecomGlow${idx}`);
    const label = document.getElementById(`ecomLabel${idx}`);
    const node = document.getElementById(`ecomProcStep${idx}`);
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

    const desc = document.getElementById("ecomProcDesc");
    const descNum = document.getElementById("ecomProcDescNum");
    const descTitle = document.getElementById("ecomProcDescTitle");
    const descText = document.getElementById("ecomProcDescText");
    const descImg = document.getElementById("ecomProcDescImg");
    const descTag = document.getElementById("ecomProcDescTag");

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

    document.querySelectorAll(`${ROOT} .pn-dot`).forEach((dot, dotIdx) => {
      dot.classList.toggle("is-active", dotIdx === idx);
    });
  }

  function init() {
    if (!document.getElementById("ecomProcDesc")) return false;

    document.querySelectorAll(`${ROOT} [data-ecom-step]`).forEach((node) => {
      if (node.dataset.ecomBound === "1") return;
      node.dataset.ecomBound = "1";

      const activate = () => {
        showStep(Number.parseInt(node.getAttribute("data-ecom-step") || "0", 10));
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
      if (dot.dataset.ecomBound === "1") return;
      dot.dataset.ecomBound = "1";
      dot.addEventListener("click", (event) => {
        event.stopPropagation();
        showStep(Number.parseInt(dot.getAttribute("data-step") || "0", 10));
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
