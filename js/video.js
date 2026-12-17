// Play a video only while the visitor is hovering over it
document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") video.play().catch(() => {});
  });

  video.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") video.pause();
  });

  // Phones have no hover, so a tap plays or pauses
  video.addEventListener("click", () => {
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  });
});
