// Снимки открываются крупно прямо на странице
const zoom = document.getElementById("zoom");
for (const link of document.querySelectorAll("a.shot")) {
  link.addEventListener("click", (event) => {
    if (!zoom.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    const image = link.querySelector("img");
    zoom.firstElementChild.src = link.href;
    zoom.firstElementChild.alt = image.alt;
    zoom.showModal();
  });
}
zoom.addEventListener("click", () => zoom.close());
