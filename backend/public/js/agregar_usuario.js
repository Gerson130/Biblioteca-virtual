document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formUsuario");
  const successAlert = document.getElementById("successAlert");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      // Construir objeto con los valores del formulario
      const data = {
        rut: document.getElementById("rutUsuario").value,
        correo: document.getElementById("correoUsuario").value,
        nombre: document.getElementById("nombreUsuario").value,
        direccion: document.getElementById("direccionUsuario").value,
        telefono: document.getElementById("telefonoUsuario").value
      };

      // Enviar datos al backend con fetch
      fetch("/agregar/usuario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(res => res.json())
        .then(response => {
          if (response.success == true) {
            // Mostrar alerta de éxito
            successAlert.classList.remove("d-none");
            successAlert.classList.add("show");

            // Limpiar formulario
            form.reset();

            // Quitar alerta luego de 3 segundos
            setTimeout(() => {
              successAlert.classList.add("d-none");
              successAlert.classList.remove("show");
            }, 4000);
          } else {
            console.error(" Error en la respuesta:", response.error);
          }
        })
        .catch(err => {
          console.error(" Error al enviar datos:", err);
        });

    } else {
      // Mostrar errores de validación
      form.classList.add("was-validated");
    }
  });
});