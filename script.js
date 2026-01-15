const all = document.getElementById("all");
const pages = [...document.querySelectorAll(".page")];
const items = [...document.querySelectorAll(".list .item")];

items.forEach((item, i) => {
  item.addEventListener("click", function (e) {
    if (e.target.classList.contains("checkbox")) {
      return;
    }
    const checkbox = item.querySelector(".checkbox.page");
    checkbox.classList.toggle("checked");
  });
});

pages.forEach((p) => {
  p.addEventListener("click", function (e) {
    p.classList.toggle("checked");
    e.stopPropagation();
  });
});

const allRow = document.getElementById("all-row");
allRow.addEventListener("click", function (e) {
  if (e.target.classList.contains("checkbox")) return;
  all.click();
});

all.addEventListener("click", (e) => {
  const enable = !all.classList.contains("checked");
  all.classList.remove("indeterminate");
  all.classList.toggle("checked", enable);
  pages.forEach((p) => {
    p.classList.toggle("checked", enable);
  });
  e.stopPropagation();
});
