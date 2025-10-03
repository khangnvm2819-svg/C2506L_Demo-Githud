
const rules = {
  "Họ tên": "darkblue",
  "Ngày sinh": "green",
  "Nghề nghiệp": "purple",
  "Mục tiêu nghề nghiệp trong tương lai": "orange",
  "Nội dung buổi học tiếp theo: Thao tác với DOM và thực hành": "crimson"
};

function colorizeByContent(container = document, map = rules) {
  const elements = Array.from(container.querySelectorAll('body *'));
  elements.forEach(el => {
    if (el.tagName === 'SCRIPT' || el.tagName === 'STYLE') return;
    const txt = (el.textContent || "").trim();
    if (!txt) return;

    for (const [needle, color] of Object.entries(map)) {
      if (txt.includes(needle)) {
el.style.color = color;
        break;
      }
    }
  });
}

document.getElementById('applyColors').addEventListener('click', () => {
  colorizeByContent(document, rules);
});



