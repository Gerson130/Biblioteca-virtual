import Libro from '../models/Libro.js';
import Autor from '../models/Autor.js';

const libroGet = async (req, res) => {
    try {
        const libros = await Libro.findAll();
        if (!libros) {
            return res.status(404).send('No se logró obtener los libros');
        }
        res.render('libro/descripcion',{libros});
    } catch (error) {
        console.log('Error al obtener los libros ',error);
        res.status(500).send('Error al obtener los libros');
    }
};

const libroPostSave = async (req, res) => {
    try {
        const datos = req.body;
        const libros = await Libro.findAll();
        let titulo;
        let autor;
        let respuesta = [];
        libros.forEach(ele => {
            titulo = ele.titulo;
            autor = ele.autor;
            if (titulo == datos.titulo && autor == datos.autor) {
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
            const guarda = await Libro.create(datos);
            res.status(200).json({ success: true });
        }
    } catch (error) {
        console.error('Error al ingresar usuario ', error);
        res.send("Error al ingresar usuairo");
    }
};

const libroView = async (req, res) => {
    try {
        const autores = await Autor.findAll();
        res.render('libro/agregar',{autores});
    } catch (error) {
        console.log('Error ',error);
        res.send('Error');
    }
};

/*const libroPostDelete = async (req, res) => {
    try {
        const {id} = req.params;
        const libro = await Libro.findByPk(id);
        if (libro) {
            const eliminar = await libro.destroy();
            res.redirect('/');
        }
    } catch (error) {
        console.log(error);
    }
};*/
const libroPostDelete = async (req, res) => {
    try{
    const {id} =req.params;
    const producto = await Libro.findByPk(id);
    if(!producto){
        return res.status(404).send('Producto no encontrado');
    }
    await producto.destroy();
    res.redirect('/');
    }
    catch(error){
        console.log('Error al eliminar el producto', error);
        res.status(500).send('Error al eliminar el producto');
    }
};


export {libroGet, libroPostSave, libroView, libroPostDelete}