import {DataTypes, Sequelize} from 'sequelize';
import db from '../config/db.js';

const Libro = db.define("Libro", {
    id: {
        type: DataTypes.INTEGER(9),
        primaryKey: true,
        autoIncrementIdentity: true,
        autoIncrement: true
    },
    titulo: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    descripcion: {
        type: DataTypes.STRING(200),
        allowNull: false
    },
    autor: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(9, 2),
        allowNull: false
    },
    categoria: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    estado: {
        type: DataTypes.STRING(40),
        allowNull: false
    },
});

export default Libro;