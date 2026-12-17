window.addEventListener("DOMContentLoaded", () => {
  const audio = document.createElement("audio");
  audio.src = "theme.mp3";
  audio.loop = true;
  document.body.appendChild(audio);

  audio.play().catch(() => {
    const startAudio = () => {
      audio.play();
      document.removeEventListener("click", startAudio);
      document.removeEventListener("keydown", startAudio);
    };
    document.addEventListener("click", startAudio);
    document.addEventListener("keydown", startAudio);
  });
});
