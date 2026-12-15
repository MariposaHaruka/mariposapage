
(() => {
  const deck = document.querySelector(".deck");
  const cards = [...document.querySelectorAll(".page-card")];
  const dots = [...document.querySelectorAll(".page-dot")];
  const prevButton = document.querySelector(".nav-arrow.prev");
  const nextButton = document.querySelector(".nav-arrow.next");
  const currentLabel = document.querySelector(".current-page");
  const progress = document.querySelector(".progress-fill");
  const progressTrack = document.querySelector(".progress-track");

  let current = 0;
  let touchStartX = 0;
  let touchStartY = 0;
  let wheelLocked = false;

  // 페이지 이동 및 무한 순환
  function showPage(index) {
    const total = cards.length;
    const next = (index + total) % total;

    if (next === current) return;

    current = next;

    cards.forEach((card, i) => {
      card.classList.toggle("is-active", i === current);
      card.classList.toggle("was-before", i < current);
      card.setAttribute(
        "aria-hidden",
        i === current ? "false" : "true"
      );
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute(
        "aria-current",
        i === current ? "page" : "false"
      );
    });

    currentLabel.textContent =
      String(current + 1).padStart(2, "0");

    progress.style.width =
      `${((current + 1) / total) * 100}%`;

    progressTrack.setAttribute(
      "aria-valuenow",
      String(current + 1)
    );

    // 무한 순환이므로 버튼 비활성화 없음
    prevButton.disabled = false;
    nextButton.disabled = false;

    history.replaceState(null, "", `#${cards[current].id}`);
  }

  // 버튼 이동
  prevButton.addEventListener("click", () => {
    showPage(current - 1);
  });

  nextButton.addEventListener("click", () => {
    showPage(current + 1);
  });

  // 페이지 바로가기
  document.querySelectorAll("[data-go]").forEach(control => {
    control.addEventListener("click", () => {
      showPage(Number(control.dataset.go));
    });
  });

  // 키보드 방향키
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") {
      showPage(current + 1);
    }

    if (event.key === "ArrowLeft") {
      showPage(current - 1);
    }
  });

  // 마우스 휠
  deck.addEventListener("wheel", event => {
    if (
      Math.abs(event.deltaY) < 18 &&
      Math.abs(event.deltaX) < 18
    ) return;

    if (wheelLocked) return;

    event.preventDefault();
    wheelLocked = true;

    const direction =
      Math.abs(event.deltaX) > Math.abs(event.deltaY)
        ? event.deltaX
        : event.deltaY;

    showPage(current + (direction > 0 ? 1 : -1));

    window.setTimeout(() => {
      wheelLocked = false;
    }, 650);
  }, { passive: false });

  // 모바일 스와이프
  deck.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  deck.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;

    if (
      Math.abs(dx) > 50 &&
      Math.abs(dx) > Math.abs(dy) * 1.2
    ) {
      showPage(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // 최초 페이지 설정
  const initialId = window.location.hash.slice(1);
  const initialIndex = cards.findIndex(
    card => card.id === initialId
  );

  current = initialIndex >= 0 ? initialIndex : 0;

  cards.forEach((card, i) => {
    card.classList.toggle("is-active", i === current);
    card.setAttribute(
      "aria-hidden",
      i === current ? "false" : "true"
    );
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });

  currentLabel.textContent =
    String(current + 1).padStart(2, "0");

  progress.style.width =
    `${((current + 1) / cards.length) * 100}%`;

  progressTrack.setAttribute(
    "aria-valuenow",
    String(current + 1)
  );

  prevButton.disabled = false;
  nextButton.disabled = false;
})();
