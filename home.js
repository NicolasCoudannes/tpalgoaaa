let presionando = false;
let temporizador;

document.addEventListener("keydown", (e) => {
  if (e.key.toLowerCase() === "s" && !presionando) {
    presionando = true;

    
    temporizador = setTimeout(() => {
      const mp3 = document.querySelector("#MP3 img");
      if (mp3) {
        mp3.classList.add("vibrar");
      }

      
      setTimeout(() => {
        window.location.href = "MenuSeleccion.html";
      }, 2000);
    }, 3000);
  }
});

document.addEventListener("keyup", (e) => {
  if (e.key.toLowerCase() === "s") {
    presionando = false;
    clearTimeout(temporizador);
  }
});
