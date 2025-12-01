import Autor from "../models/Autor.js";

const autorPost = async (req, res) => {
    try {
        const datos = req.body;
        const libros = await Autor.findAll();
        let nombre;
        let nacionalidad;
        let respuesta = [];
        libros.forEach(ele => {
            nombre = ele.nombre;
            nacionalidad = ele.nacionalidad;
            if (nombre == datos.nombre && nacionalidad == datos.nacionalidad) {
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
            const guarda = await Autor.create(datos);
            res.status(200).json({ success: true });
        }
    } catch (error) {
        console.error('Error al ingresar usuario ', error);
        res.send("Error al ingresar usuairo");
    }
};

const autorView = async (req, res) => {
    try {
        res.render('autor/agregar');
    } catch (error) {
        res.send('Error');
    }
};

const autoresEnReservasView = async (req, res) => {
    try {
        const autores = await Autor.findAll();
        res.render('libro/agregar',{autores});
    } catch (error) {
        console.log('Error ',error);
        res.send('Error');
    }
};

export {autorPost, autoresEnReservasView, autorView}