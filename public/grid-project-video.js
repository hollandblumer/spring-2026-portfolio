(() => {
  const sources = [
    "/videos/springcompilation.mp4",
    "/videos/typeexperiments.mp4",
    "/videos/count.mp4",
    "/videos/ccnyc-twist.mp4",
    "/videos/katiegrover.mp4",
    "/videos/seasons.mp4",
    "/videos/Card Layout.mp4",
    "/videos/Ribbon Fold.mp4",
    "/videos/ccnyc-showcase-4x5.mp4",
    "/videos/slinkygrid.mp4",
  ];
  const videos = sources.map((src) => {
    const video = document.createElement("video");
    video.src = src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.load();
    return video;
  });

  let canvas;
  let context;
  let lastPaint = 0;

  window.__hbGridProject = (paper, scrollPosition = 0) => {
    const now = performance.now();
    if (now - lastPaint < 33) return;
    lastPaint = now;

    const nextCanvas = paper?.material?.map?.image;
    if (!(nextCanvas instanceof HTMLCanvasElement)) return;
    if (canvas !== nextCanvas) {
      canvas = nextCanvas;
      context = canvas.getContext("2d");
    }
    if (!context) return;

    const projectCount = videos.length;
    const focus = ((scrollPosition + 0.5) % 1 + 1) % 1;
    const active = new Set(
      videos
        .map((_, index) => {
          const center = (index + 0.5) / projectCount;
          const direct = Math.abs(center - focus);
          return { index, distance: Math.min(direct, 1 - direct) };
        })
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 4)
        .map(({ index }) => index),
    );
    const tileWidth = canvas.width / projectCount;
    const tileHeight = canvas.height;
    let drewFrame = false;

    videos.forEach((video, index) => {
      if (active.has(index)) {
        if (video.paused) video.play().catch(() => {});
      } else if (!video.paused) {
        video.pause();
      }
      if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) return;
      const containFullFrame = index === 5;
      const scale = containFullFrame
        ? Math.min(tileWidth / video.videoWidth, tileHeight / video.videoHeight)
        : Math.max(tileWidth / video.videoWidth, tileHeight / video.videoHeight);
      const width = video.videoWidth * scale;
      const height = video.videoHeight * scale;
      const tileX = index * tileWidth;

      context.save();
      context.beginPath();
      context.rect(tileX, 0, tileWidth, tileHeight);
      context.clip();
      if (containFullFrame) {
        context.fillStyle = "#050505";
        context.fillRect(tileX, 0, tileWidth, tileHeight);
      }
      context.drawImage(
        video,
        tileX + (tileWidth - width) / 2,
        (tileHeight - height) / 2,
        width,
        height,
      );
      context.restore();
      drewFrame = true;
    });

    if (drewFrame) paper.material.map.needsUpdate = true;
  };

  document.addEventListener("visibilitychange", () => {
    videos.forEach((video) => {
      if (document.hidden) video.pause();
      else video.play().catch(() => {});
    });
  });
})();
