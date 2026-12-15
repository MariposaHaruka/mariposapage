
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

let currentIndex = 0;
let isAnimating = false;

const animationDuration = 400;

function changeTab(nextIndex) {
    if (isAnimating) return;
    if (nextIndex < 0 || nextIndex >= tabPanels.length) return;
    if (nextIndex === currentIndex) return;

    isAnimating = true;

    const currentPanel = tabPanels[currentIndex];
    const nextPanel = tabPanels[nextIndex];

    // 다음 탭으로 이동하는지 이전 탭으로 이동하는지 판단
    const isNext = nextIndex > currentIndex;

    // 방향별 애니메이션 설정
    const currentClasses = isNext
        ? ["text-out-down", "image-out-right"]
        : ["text-out-up", "image-out-left"];

    const nextClasses = isNext
        ? ["text-in-up", "image-in-left"]
        : ["text-in-down", "image-in-right"];

    // 다음 패널을 먼저 표시
    nextPanel.hidden = false;

    // 현재 패널과 다음 패널에 애니메이션 적용
    currentPanel.classList.add(...currentClasses);
    nextPanel.classList.add(...nextClasses);

    // 탭 버튼 상태 변경
    tabButtons.forEach((button, index) => {
        const selected = index === nextIndex;

        button.classList.toggle("active", selected);
        button.setAttribute("aria-selected", String(selected));
    });

    // 애니메이션 종료 후 정리
    setTimeout(() => {
        currentPanel.hidden = true;

        currentPanel.classList.remove(...currentClasses);
        nextPanel.classList.remove(...nextClasses);

        currentIndex = nextIndex;
        isAnimating = false;
    }, animationDuration);
}

// 탭 버튼 이벤트
tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        changeTab(index);
    });
});
