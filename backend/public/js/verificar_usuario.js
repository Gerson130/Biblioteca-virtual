document.addEventListener("DOMContentLoaded", () => {
  const btnBuscar = document.getElementById("btnBuscarUsuario");
  const rutInput = document.getElementById("rutVerificar");
  const alertUsuario = document.getElementById("alertUsuario");

  btnBuscar.addEventListener("click", () => {
    const rut = rutInput.value;

    if (!rut) {
      alertUsuario.textContent = "⚠️ Ingresa un RUT para buscar.";
      alertUsuario.className = "alert alert-warning";
      alertUsuario.classList.remove("d-none");
      return;
    }

    fetch(`/${rut}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          alertUsuario.textContent = " Usuario registrado en la base de datos.";
          alertUsuario.className = "alert alert-success";
        } else {
          alertUsuario.textContent = " Usuario no encontrado.";
          alertUsuario.className = "alert alert-danger";
        //agregar un sgundo para enviar hacia otro formulario
          setTimeout(() => {
            window.location.href = `/agregarusuario`;
          }, 1000);
        }
        alertUsuario.classList.remove("d-none");

        // Resetear el input para que pueda usarse en el formulario de reserva
        rutInput.value = "";
      })
      .catch(err => {
        console.error("Error al verificar usuario:", err);
        alertUsuario.textContent = "Error al consultar usuario.";
        alertUsuario.className = "alert alert-danger";
        alertUsuario.classList.remove("d-none");
      });
  });
});