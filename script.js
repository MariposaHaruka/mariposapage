
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

// 탭 순서
const tabIds = ["profile", "story", "details", "gallery"];

let currentTabIndex = 0;

// 탭 전환 함수
function changeTab(index) {
    if (index < 0 || index >= tabIds.length) return;

    currentTabIndex = index;

    tabButtons.forEach((button, i) => {
        button.classList.toggle("active", i === index);
        button.setAttribute("aria-selected", i === index);
    });

    tabPanels.forEach((panel, i) => {
        panel.hidden = i !== index;
        panel.classList.toggle("active", i === index);
    });
}

// 탭 버튼 클릭
tabButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
        changeTab(index);
    });
});

// 좌우 스와이프
const content = document.querySelector(".tab-content");

let startX = 0;
let startY = 0;

content.addEventListener("touchstart", (event) => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
}, { passive: true });

content.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].clientX;
    const endY = event.changedTouches[0].clientY;

    const diffX = endX - startX;
    const diffY = endY - startY;

    // 세로 스크롤이 더 큰 경우 무시
    if (Math.abs(diffX) < 60) return;
    if (Math.abs(diffX) < Math.abs(diffY)) return;

    if (diffX < 0) {
        changeTab(currentTabIndex + 1);
    } else {
        changeTab(currentTabIndex - 1);
    }
});
