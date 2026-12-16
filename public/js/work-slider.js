(() => {
  "use strict";

  const section = document.querySelector("#work");
  const track = section?.querySelector(".work__grid");
  if (!section || !track) return;

  const filtersRoot = section.querySelector(".work__filters");
  const prevBtn = section.querySelector(".work__nav--prev");
  const nextBtn = section.querySelector(".work__nav--next");
  const dotsRoot = section.querySelector(".work__dots");
  const counter = section.querySelector(".work__counter");
  const emptyEl = section.querySelector(".work__empty");

  const INTERVAL = 3500;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let timer = 0;
  let hovering = false;
  let inView = false;
  let autoplayStopped = false;
  let activeFilter = "all";
  let scrollRaf = 0;

  const cards = () => [...track.querySelectorAll(".work-card[data-category]")];
  const categoriesOf = (card) =>
    (card.dataset.category || "").split(/\s+/).filter(Boolean);

  const visibleCards = () =>
    cards().filter((card) => card.style.display !== "none");

  const padLeft = () => parseFloat(getComputedStyle(track).paddingLeft) || 0;

  // Desktop shows 3 cards, so the track used to end once card 7 was at the
  // left edge. Cards 8 and 9 could never become the active slide. A trailing
  // spacer gives the last cards enough room to align to the start.
  const endSpacer = document.createElement("div");
  endSpacer.className = "work__end-spacer";
  endSpacer.setAttribute("aria-hidden", "true");
  endSpacer.style.flex = "0 0 auto";
  endSpacer.style.width = "0px";
  endSpacer.style.scrollSnapAlign = "none";
  endSpacer.style.pointerEvents = "none";
  track.appendChild(endSpacer);

  const syncEndSpacer = () => {
    const list = visibleCards();
    const saved = track.scrollLeft;
    endSpacer.style.width = "0px";
    if (list.length <= 1) return;

    const last = list[list.length - 1];
    const target = Math.max(0, last.offsetLeft - track.offsetLeft - padLeft());
    const max = Math.max(0, track.scrollWidth - track.clientWidth);
    const deficit = Math.max(0, Math.ceil(target - max));
    endSpacer.style.width = `${deficit}px`;
    if (track.scrollLeft !== saved) track.scrollLeft = saved;
  };

  const scrollToCard = (card, behavior = "smooth") => {
    if (!card) return;
    track.scrollTo({
      left: card.offsetLeft - track.offsetLeft - padLeft(),
      behavior: reduceMotion ? "auto" : behavior,
    });
  };

  const activeIndex = () => {
    const list = visibleCards();
    if (!list.length) return 0;
    const left = track.scrollLeft + 2;
    let idx = 0;
    list.forEach((card, i) => {
      if (card.offsetLeft - track.offsetLeft - padLeft() <= left) idx = i;
    });
    return idx;
  };

  const updatePager = () => {
    const list = visibleCards();
    const total = list.length;
    const idx = total ? activeIndex() : 0;

    if (counter) {
      counter.textContent = total ? `${idx + 1} / ${total}` : "0 / 0";
    }

    if (dotsRoot) {
      const dots = [...dotsRoot.querySelectorAll(".work__dot")];
      if (dots.length !== total) {
        dotsRoot.innerHTML = list
          .map(
            (_, i) =>
              `<button type="button" class="work__dot${i === idx ? " is-active" : ""}" role="tab" aria-label="Go to case study ${i + 1}" aria-selected="${i === idx ? "true" : "false"}"></button>`,
          )
          .join("");
      } else {
        dots.forEach((dot, i) => {
          const on = i === idx;
          dot.classList.toggle("is-active", on);
          dot.setAttribute("aria-selected", on ? "true" : "false");
        });
      }
    }

    const canScroll = track.scrollWidth - track.clientWidth > 2;
    if (prevBtn) prevBtn.disabled = !total || (!canScroll && total <= 1);
    if (nextBtn) nextBtn.disabled = !total || (!canScroll && total <= 1);
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = 0;
  };

  const stopAutoplayPermanently = () => {
    autoplayStopped = true;
    stop();
  };

  const start = () => {
    stop();
    if (autoplayStopped || reduceMotion || hovering || !inView || document.hidden) {
      return;
    }
    if (visibleCards().length <= 1) return;
    if (track.scrollWidth - track.clientWidth <= 2) return;
    timer = window.setInterval(step, INTERVAL);
  };

  const step = () => {
    const list = visibleCards();
    if (list.length <= 1) return;
    const max = track.scrollWidth - track.clientWidth;
    if (max <= 2) return;
    const next = list.find(
      (card) =>
        card.offsetLeft - track.offsetLeft - padLeft() > track.scrollLeft + 2,
    );
    scrollToCard(next || list[0]);
  };

  const goBy = (delta) => {
    const list = visibleCards();
    if (!list.length) return;
    const idx = activeIndex();
    const next = list[(idx + delta + list.length) % list.length];
    scrollToCard(next);
    updatePager();
  };

  const updateCounts = () => {
    if (!filtersRoot) return;
    const allCards = cards();
    const buttons = [...filtersRoot.querySelectorAll(".work__filter")];

    buttons.forEach((btn) => {
      const filter = btn.dataset.filter || "all";
      const count =
        filter === "all"
          ? allCards.length
          : allCards.filter((card) => categoriesOf(card).includes(filter))
              .length;

      const em = btn.querySelector("em");
      if (em) em.textContent = String(count);

      const hide = filter !== "all" && count === 0;
      btn.hidden = hide;
      btn.style.display = hide ? "none" : "";
      if (hide && btn.classList.contains("is-active")) {
        activeFilter = "all";
      }
    });
  };

  const applyFilter = (filter, { scroll = true } = {}) => {
    activeFilter = filter || "all";
    const buttons = filtersRoot
      ? [...filtersRoot.querySelectorAll(".work__filter")]
      : [];

    buttons.forEach((btn) => {
      const on = (btn.dataset.filter || "all") === activeFilter;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", on ? "true" : "false");
    });

    cards().forEach((card) => {
      const match =
        activeFilter === "all" ||
        categoriesOf(card).includes(activeFilter);
      card.style.display = match ? "" : "none";
      card.style.opacity = match ? "1" : "0";
      card.style.transform = match ? "" : "scale(.98)";
      card.setAttribute("aria-hidden", match ? "false" : "true");
    });

    const list = visibleCards();
    if (emptyEl) emptyEl.hidden = list.length > 0;
    track.hidden = list.length === 0;
    syncEndSpacer();

    if (scroll) {
      track.scrollTo({ left: 0, behavior: "auto" });
      if (list[0]) scrollToCard(list[0], "auto");
    }

    updatePager();
    start();
  };

  if (filtersRoot) {
    filtersRoot.addEventListener("click", (event) => {
      const btn = event.target.closest(".work__filter");
      if (!btn || btn.hidden) return;
      applyFilter(btn.dataset.filter || "all");
    });
  }

  prevBtn?.addEventListener("click", () => {
    stopAutoplayPermanently();
    goBy(-1);
  });

  nextBtn?.addEventListener("click", () => {
    stopAutoplayPermanently();
    goBy(1);
  });

  dotsRoot?.addEventListener("click", (event) => {
    const dot = event.target.closest(".work__dot");
    if (!dot) return;
    stopAutoplayPermanently();
    const list = visibleCards();
    const idx = [...dotsRoot.querySelectorAll(".work__dot")].indexOf(dot);
    if (idx >= 0 && list[idx]) {
      scrollToCard(list[idx]);
      updatePager();
    }
  });

  track.addEventListener("mouseenter", () => {
    hovering = true;
    stop();
  });
  track.addEventListener("mouseleave", () => {
    hovering = false;
    start();
  });
  track.addEventListener("focusin", () => {
    hovering = true;
    stop();
  });
  track.addEventListener("focusout", () => {
    hovering = false;
    start();
  });
  track.addEventListener(
    "touchstart",
    () => {
      stop();
    },
    { passive: true },
  );
  track.addEventListener(
    "touchend",
    () => {
      if (!autoplayStopped) window.setTimeout(start, INTERVAL);
    },
    { passive: true },
  );

  track.addEventListener(
    "scroll",
    () => {
      window.cancelAnimationFrame(scrollRaf);
      scrollRaf = window.requestAnimationFrame(updatePager);
    },
    { passive: true },
  );

  document.addEventListener("visibilitychange", start);

  new IntersectionObserver((entries) => {
    inView = entries.some((entry) => entry.isIntersecting);
    start();
  }).observe(track);

  updateCounts();

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => {
      syncEndSpacer();
      updatePager();
    }).observe(track);
  }

  applyFilter(
    filtersRoot?.querySelector(".work__filter.is-active")?.dataset.filter ||
      "all",
    { scroll: false },
  );
})();
