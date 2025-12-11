let items = document.querySelectorAll(".item");
let nextBtn = document.getElementById("next");
let prevBtn = document.getElementById("prev");
let active = 0;
let countItem = items.length;

function loadShow() {
  items.forEach((item, index) => {
    let diff = index - active;

    if (diff > countItem / 2) diff -= countItem;
    if (diff < -countItem / 2) diff += countItem;

    const VISIBLE = 3;
    let xOffset = diff * 180;
    let scale = 1 - Math.abs(diff) * 0.15;

    if (Math.abs(diff) <= VISIBLE) {
      item.style.opacity = 1;
      item.style.zIndex = 10 - Math.abs(diff);
      item.style.transform = `translate(calc(-50% + ${xOffset}px), -50%) scale(${scale})`;
      item.style.pointerEvents = diff === 0 ? "auto" : "none";
    } else {
      item.style.opacity = 0;
      item.style.zIndex = -1;
      item.style.transform = `translate(calc(-50% + ${xOffset}px), -50%) scale(0)`;
      item.style.pointerEvents = "none";
    }
  });
}

loadShow();

nextBtn.onclick = () => {
  active = (active + 1) % countItem;
  loadShow();
};
prevBtn.onclick = () => {
  active = (active - 1 + countItem) % countItem;
  loadShow();
};

items.forEach((item) => {
  const swatches = item.querySelectorAll(".dot");
  const img = item.querySelector(".image-area img");

  swatches.forEach((dot) => {
    dot.addEventListener("click", () => {
      if (dot.dataset.image) {
        img.style.opacity = 0.5;
        setTimeout(() => {
          img.src = dot.dataset.image;
          img.style.opacity = 1;
        }, 150);
      }
    });
  });
});
document.querySelectorAll(".footer-social a").forEach((icon) => {
  icon.addEventListener("mouseover", () => {
    icon.style.transform = "scale(1.2)";
  });
  icon.addEventListener("mouseout", () => {
    icon.style.transform = "scale(1)";
  });
});
