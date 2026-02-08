// メニュー開く
const toggleButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

toggleButton.addEventListener("click", () => {
  toggleButton.classList.toggle("active");
  mobileMenu.classList.toggle("active");
});

// ウィンドウ幅が変わったときの処理
window.addEventListener('resize', () => {
  if (window.innerWidth > 620) {
    // 620px以上ならメニューを閉じる（activeクラスを外す）
    toggleButton.classList.remove("active");
    mobileMenu.classList.remove("active");
  }
});



// 初期表示は「すべて」
document.querySelectorAll(".news-contents.all").forEach(item => {
  item.classList.add("show");
});

document.querySelectorAll(".button-news").forEach(tab => {
  tab.addEventListener("click", () => {
    // タブのアクティブ切り替え
    document.querySelectorAll(".button-news").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // 表示切り替え
    const target = tab.dataset.target;
    document.querySelectorAll(".news-contents").forEach(item => {
      item.classList.remove("show"); // ← まず全削除
    });
    document.querySelectorAll(".news-contents").forEach(item => {
      if (target === "all" && item.classList.contains("all")) {
        item.classList.add("show");
      }
      if (target === "featured" && item.classList.contains("featured")) {
        item.classList.add("show");
      }
    });
  });
})

document.querySelectorAll(".accordion-item").forEach(item => {
  const header = item.querySelector(".accordion-header");
  const content = item.querySelector(".accordion-content");

  item.addEventListener("click", () => {
    header.classList.toggle("active");

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
      content.classList.remove("open");
    } else {
      content.style.maxHeight = content.scrollHeight + "50px";
      content.classList.add("open");
    }
  });
});

