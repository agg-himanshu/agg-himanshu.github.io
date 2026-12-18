const demo = document.querySelector("#demo");
const trigger = document.querySelector('[data-open="demo"]');
const video = demo.querySelector("video");

trigger.addEventListener("click", (event) => {
  if (typeof demo.showModal !== "function" || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  demo.showModal();
  video.play().catch(() => {
    // Native controls remain available if the browser requires another tap.
  });
});

demo.addEventListener("close", () => video.pause());
demo.addEventListener("click", (event) => {
  if (event.target !== demo) return;
  const bounds = demo.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) demo.close();
});
