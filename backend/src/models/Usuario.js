import {DataTypes, Sequelize} from 'sequelize';
import db from '../config/db.js';

const Usuario = db.define("Usuario", {
    rut: {
        type: DataTypes.STRING(10),
        primaryKey:true,
        allowNull:false
    },
    correo: {
        type: DataTypes.STRING(30),
        allowNull: false
    },
    nombre: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    direccion: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING(12),
        allowNull: false
    }
});

export default Usuario;