window.addEventListener("DOMContentLoaded", () => {
  const audio = document.createElement("audio");
  audio.src = "theme.mp3";
  audio.loop = true;
  document.body.appendChild(audio);

  const startAudio = () => {
    audio.play().then(() => {
      document.removeEventListener("click", startAudio);
      document.removeEventListener("touchstart", startAudio);
      document.removeEventListener("keydown", startAudio);
      window.removeEventListener("scroll", startAudio);
    }).catch(() => {});
  };

  audio.play().catch(() => {
    document.addEventListener("click", startAudio);
    document.addEventListener("touchstart", startAudio);
    document.addEventListener("keydown", startAudio);
    window.addEventListener("scroll", startAudio);
  });
});
