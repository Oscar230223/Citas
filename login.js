document.getElementById("btnUsuario").addEventListener("click", () => {
  // Redirigir al formulario de citas
  window.location.href = "formulario.html"; // tu archivo de agendar citas
});

document.getElementById("btnAdmin").addEventListener("click", () => {
  // Mostrar formulario admin
  document.getElementById("formAdmin").style.display = "block";
});

document.getElementById("formAdmin").addEventListener("submit", (e) => {
  e.preventDefault();

  const correo = document.getElementById("correo").value;
  const password = document.getElementById("password").value;

  // Credenciales simples (puedes cambiarlas)
  const adminEmail = "admin@barber.com";
  const adminPass = "1234";

  if (correo === adminEmail && password === adminPass) {
    window.location.href = "Admin.html"; // página para admin
  } else {
    document.getElementById("errorMsg").style.display = "block";
  }
});
