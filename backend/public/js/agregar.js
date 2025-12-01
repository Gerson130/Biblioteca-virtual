document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formLibro");
    const successAlert = document.getElementById("successAlert");

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (form.checkValidity()) {
            // Construir objeto con los valores del formulario
            const data = {
                titulo: document.getElementById("tituloLibro").value,
                descripcion: document.getElementById("descripcionLibro").value,
                autor: document.getElementById("autorLibro").value,
                precio: document.getElementById("valorLibro").value,
                categoria: document.getElementById('categoriaLibro').value,
                estado: document.getElementById("estadoLibro").value,
            };
            
            // Enviar datos al backend con fetch
            fetch("/ingresar/libro", {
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
                    alert(`ff${response.success}`)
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