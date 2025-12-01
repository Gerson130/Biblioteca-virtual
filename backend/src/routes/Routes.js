import express from 'express';
import { libroGet, libroPostSave, libroView, libroPostDelete } from '../controllers/LibroController.js';
import { usuarioGet, usuarioPost, usuarioReservaGet, usuarioView } from '../controllers/UsuarioController.js'
import { reservaPost, reservaView, reservaRegistroView } from '../controllers/ReservaController.js';
import { homeView } from "../controllers/HomeController.js";
import {autorView, autorPost} from "../controllers/AutorController.js";

const router = express.Router();


router.get('/', homeView);
router.get('/agregar/autor', autorView);
router.post('/agregar/autor', autorPost);

router.get('/ver/libros', libroGet);
router.post('/ingresar/libro', libroPostSave);
router.get('/guardar/libro', libroView);
router.post('/eliminar/libro/:id', libroPostDelete);

router.get('/agregar/usuario', usuarioView);
router.post('/', usuarioPost);

router.get('/', usuarioGet);
router.post('/agregar/usuario', usuarioPost);

router.post('/guardar/reserva', reservaPost);
router.get('/agregar/reserva/:id', reservaView);
router.get('/buscar/usuario/:rut', usuarioReservaGet);
router.get('/registro/reserva', reservaRegistroView);

export default router;