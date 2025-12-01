import Reserva from "../models/Reserva.js";
import Libro from "../models/Libro.js";

const reservaPost = async (req, res) => {
    try {
        const datos = req.body;

        /*if (!datos.titulo_libro || !datos.precio_libro || !datos.fecha || !datos.id_libro || !datos.nombre_usuario || !datos.rut_usuario) {
            return res.status(400).json({succes: false ,error: "Todos los campos son obligatorios" });
        }*/
        const libros = await Reserva.findAll();
        let libro;
        let usuario;
        let respuesta = [];
        libros.forEach(ele => {
            libro = ele.id_libro;
            usuario = ele.rut_usuario;
            if (libro == datos.id_libro && usuario == datos.rut_usuario) {
                respuesta.push('hola');
                console.log(respuesta);
            }
        });
        if(respuesta.length >= 1) {
            console.log('buenas noches');
            console.log(respuesta.length);
            res.status(400).json({ success: false });
        } else {
            console.log('no sé');
            const guarda = await Reserva.create(datos);
            res.status(200).json({ success: true });
        }
    } catch (error) {
        console.error('Error al ingresar usuario ', error);
        res.send("Error al ingresar usuairo");
    }
};


const reservaView = async (req, res) => {
    try {
        const {id} = req.params;
        const libro = await Libro.findByPk(id);
        const fecha = new Date();
        res.render('reserva/agregar', {libro, fecha});
    } catch (error) {
        console.log('Error ',error);
        res.send('Error');
    }
};

const reservaRegistroView = async (req, res) => {
    try {
        const reservas = await Reserva.findAll();
        res.render('reserva/registro', {reservas});
    } catch (error) {
        console.error('Error ',error);
        res.send('Error');
    }
};

export {reservaPost, reservaView, reservaRegistroView}