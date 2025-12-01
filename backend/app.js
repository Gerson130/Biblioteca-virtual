import express, {json, urlencoded} from 'express';
import {database} from './src/config/db.js';
import './src/models/Libro.js';
import './src/models/Usuario.js';
import './src/models/Autor.js';
import './src/models/Reserva.js';
import Routes from './src/routes/Routes.js';

const app = express();

const port = 4000;

database();
app.listen(port, () => {console.log(`Servidor corriendo en el puerto ${port}`)});
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use('/', Routes);

app.set('view engine','pug');
app.set('views','./src/views');
app.use(express.static('./public'));



