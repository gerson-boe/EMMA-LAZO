// 🔓 BLOQUEO DE ENTRADA
window.verificarNombre = function () {
  const nombre = document.getElementById("nombre").value.trim();

  if (nombre === "") {
    error.textContent = "😾 El chibi se enoja… escribe tu nombre.";
    estado = "Angry";
    frame = 0;
    return;
  }

  // 📤 ENVIAR A GOOGLE SHEETS (SIN CORS)
  const datos = new FormData();
  datos.append("nombre", nombre);

  fetch("https://script.google.com/macros/s/AKfycbxjH_CeE66XztWJe5qdeXn4J8F1lhsq-7VH980Dd_lhRf3Pk4d3pC_QW_F3_b3-j3_M/exec", {
    method: "POST",
    body: datos
  })
  .then(res => res.text())
  .then(data => {
    console.log("Guardado:", data);
  })
  .catch(err => {
    console.error("Error:", err);
  });

  // 🔓 DESBLOQUEAR APP
  document.getElementById("pantalla-bloqueo").style.display = "none";
  document.getElementById("app").classList.remove("oculto");
  estado = "Idle";
  hablar("bienvenido al mundo gatuno 😸");
};