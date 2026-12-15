
const tabButtons = document.querySelectorAll(".tab-button");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {

    button.addEventListener("click", () => {

        // 모든 탭 비활성화
        tabButtons.forEach((tab) => {
            tab.classList.remove("active");
            tab.setAttribute("aria-selected", "false");
        });

        // 모든 콘텐츠 숨기기
        tabPanels.forEach((panel) => {
            panel.classList.remove("active");
            panel.hidden = true;
        });

        // 선택한 탭 활성화
        button.classList.add("active");
        button.setAttribute("aria-selected", "true");

        // 해당 콘텐츠 표시
        const targetId = button.dataset.tab;
        const targetPanel = document.getElementById(targetId);

        targetPanel.hidden = false;
        targetPanel.classList.add("active");

    });

});
