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

  function showPage(index) {
    const next = Math.max(0, Math.min(cards.length - 1, index));
    if (next === current) return;
    const old = current;
    current = next;

    cards.forEach((card, i) => {
      card.classList.toggle("is-active", i === current);
      card.classList.toggle("was-before", i < current);
      card.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
      dot.setAttribute("aria-current", i === current ? "page" : "false");
    });
    currentLabel.textContent = String(current + 1).padStart(2, "0");
    progress.style.width = `${((current + 1) / cards.length) * 100}%`;
    progressTrack.setAttribute("aria-valuenow", String(current + 1));
    prevButton.disabled = current === 0;
    nextButton.disabled = current === cards.length - 1;
    history.replaceState(null, "", `#${cards[current].id}`);
  }

  prevButton.addEventListener("click", () => showPage(current - 1));
  nextButton.addEventListener("click", () => showPage(current + 1));
  document.querySelectorAll("[data-go]").forEach(control => {
    control.addEventListener("click", () => showPage(Number(control.dataset.go)));
  });

  // 키보드 좌우 방향키로 페이지 이동
  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight") showPage(current + 1);
    if (event.key === "ArrowLeft") showPage(current - 1);
  });

  // PC 마우스 휠: 세로 휠을 카드 이동으로 변환
  deck.addEventListener("wheel", event => {
    if (Math.abs(event.deltaY) < 18 && Math.abs(event.deltaX) < 18) return;
    if (wheelLocked) return;
    event.preventDefault();
    wheelLocked = true;
    const direction = Math.abs(event.deltaX) > Math.abs(event.deltaY)
      ? event.deltaX : event.deltaY;
    showPage(current + (direction > 0 ? 1 : -1));
    window.setTimeout(() => { wheelLocked = false; }, 650);
  }, { passive: false });

  // 모바일 터치 스와이프
  deck.addEventListener("touchstart", event => {
    touchStartX = event.changedTouches[0].clientX;
    touchStartY = event.changedTouches[0].clientY;
  }, { passive: true });

  deck.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - touchStartX;
    const dy = event.changedTouches[0].clientY - touchStartY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      showPage(current + (dx < 0 ? 1 : -1));
    }
  }, { passive: true });

  // URL 해시로 직접 진입할 경우 해당 카드 표시
  const initialId = window.location.hash.slice(1);
  const initialIndex = cards.findIndex(card => card.id === initialId);
  if (initialIndex >= 0) {
    current = initialIndex;
    cards.forEach((card, i) => {
      card.classList.toggle("is-active", i === current);
      card.setAttribute("aria-hidden", i === current ? "false" : "true");
    });
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    currentLabel.textContent = String(current + 1).padStart(2, "0");
    progress.style.width = `${((current + 1) / cards.length) * 100}%`;
    progressTrack.setAttribute("aria-valuenow", String(current + 1));
    prevButton.disabled = current === 0;
    nextButton.disabled = current === cards.length - 1;
  } else {
    cards.forEach((card, i) => card.setAttribute("aria-hidden", i === 0 ? "false" : "true"));
  }
})();
