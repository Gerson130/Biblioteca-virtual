document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formAutor");
  const successAlert = document.getElementById("successAlert");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      // Construir objeto con los valores del formulario
      const data = {
        nombre: document.getElementById("nombreAutor").value,
        nacionalidad: document.getElementById("nacionalidadAutor").value
      };

      // Enviar datos al backend con fetch
      fetch("/agregar/autor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(res => res.json())
        .then(response => {
          if (response.success) {
            // Mostrar alerta de éxito
            successAlert.classList.remove("d-none");
            successAlert.classList.add("show");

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