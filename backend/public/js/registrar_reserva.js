document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formReserva");
  const successAlert = document.getElementById("successAlert");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      // Construir objeto con los valores del formulario
      const data = {
        titulo_libro: document.getElementById('tituloLibro').value,
        precio_libro: document.getElementById("precioLibro").value,
        fecha: document.getElementById("fechaReserva").value,
        id_libro: document.getElementById("idLibro").value,
        nombre_usuario: document.getElementById("nombreUsuario").value,
        rut_usuario: document.getElementById("rutUsuario").value
      };

      // Enviar datos al backend con fetch
      fetch("/guardar/reserva", {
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
            alert('reserva ingresada exitosamente');

            // Limpiar formulario
            form.reset();

            // Quitar alerta luego de 3 segundos
            setTimeout(() => {
              successAlert.classList.add("d-none");
              successAlert.classList.remove("show");
            }, 3000);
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