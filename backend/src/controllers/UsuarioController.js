import Usuario from "../models/Usuario.js";

const usuarioPost = async (req, res) => {
    try {
        const datos = req.body;
        const libros = await Usuario.findAll();
        let rut;
        let respuesta = [];
        libros.forEach(ele => {
            rut = ele.rut;
            if (rut == datos.rut) {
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
            const guarda = await Usuario.create(datos);
            res.status(200).json({ success: true });
        }
    } catch (error) {
        console.error('Error al ingresar usuario ', error);
        res.send("Error al ingresar usuairo");
    }
};

const usuarioView = (req, res) => {
    try {
        res.render('usuario/agregar');
    } catch (error) {
        console.log('Error ', error);
        res.send('Error');
    }
};

const usuarioGet = async (req, res) => {
    try {
        const {rut} = req.params;
        const usuario = await Usuario.findByPk(rut);
        if (usuario) {
                res.json({ success: true, usuario });
            } else {
                res.json({ success: false });
            }
    } catch (error) {
        console.error('Error');
        res.status(500).json({ success: false, error: "Error interno" });
    }
};

const usuarioReservaGet = async (req, res) => {
    try {
        const {rut} = req.params; 
        if (rut == null) {
            console.log('Ingrese usuario porfavor');
            res.status(404).json({ success: false });
        } else {
            const usuario = await Usuario.findByPk(rut);
            if (!usuario) {
                console.log('El usuario no se encontró');
                res.status(404).json({ success: false });
            } else {
                console.log('Usuario encontrado',usuario.nombre);
                res.send(usuario);
            }
        }
        console.log(rut);
    } catch (error) {
        console.error('Error', error);
        res.send('Error');
    }
};

export {usuarioPost, usuarioView, usuarioGet, usuarioReservaGet}