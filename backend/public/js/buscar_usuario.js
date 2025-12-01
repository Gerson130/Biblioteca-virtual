document.getElementById('btnBuscar').addEventListener('click', buscar);

async function buscar() {
    try {
        let usuario = document.getElementById('rutUsuario').value;
        let rut = document.getElementById('rut');
        let nombre = document.getElementById('nombre');
        let boton = document.getElementById('boton');
        var dato = await fetch(`/buscar/usuario/${usuario}`,{
            method: 'GET',
        });

        var f = await dato.json();
        if (dato.status == 404){
            nombre.innerHTML=``;
            rut.innerHTML=``;
            boton.innerHTML=``;

            alert('Usuario no encontrado');
        }
        if (dato.status == 200) {
            nombre.innerHTML=`<label for="Nombre de usuario">Nombre de usuario
                            <input class="form-control" id="nombreUsuario" type="text" value=${f.nombre} name="nombre_usuario"/>
                        </label>`;
            rut.innerHTML=`<label for="Rut de usuario">Rut de usuario
                            <input class="form-control" id="rutUsuario" type="text" value=${usuario} name="rut_usuario"/>
                        </label>`;
            boton.innerHTML=`<button class="btn-primary" id="enviar" type="submit">Finalizar reserva</button>`;
            alert('Usuario encontrado');

            const data = {
                titulo_libro: document.getElementById('tituloLibro').value,
                precio_libro: document.getElementById("valorLibro").value,
                fecha: document.getElementById("fechaReserva").value,
                id_libro: document.getElementById("idLibro").value,
                nombre_usuario: document.getElementById("nombreUsuario").value,
                rut_usuario: document.getElementById("rutUsuario").value
            };

            document.getElementById('enviar').addEventListener('click', reservar(data));
        }
    } catch (error) {
        console.log('Error', error);
        alert('Ingrese el rut porfavor');
    }
};

async function reservar(data) {
    console.log(data);
        fetch("/guardar/reserva", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)}).then(res => res.json()).then(response => {
                if (response.success == true) {
                alert('reserva ingresada exitosamente');
            } else {
                console.error(" Error en la respuesta:", response.error);
            }
        }).catch(err => {
    //console.error(" Error al enviar datos:", err);
        });
};