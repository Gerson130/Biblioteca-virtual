import { DataTypes, Sequelize } from "sequelize";
import db from "../config/db.js";
import Libro from "../models/Libro.js";
import Usuario from "../models/Usuario.js";

const Reserva = db.define("Reserva", {
    id: {
        type: DataTypes.INTEGER(9),
        primaryKey: true,
        autoIncrement: true,
    },
    titulo_libro:{
        type: DataTypes.STRING(50),
        allowNull: false
    },
    precio_libro: {
        type: DataTypes.DECIMAL(9,2),
        allowNull: false
    },
    fecha: {
        type: DataTypes.DATEONLY
    },
    nombre_usuario:{
        type: DataTypes.STRING(50),
        allowNull: false
    },
    rut_usuario: {
        type: DataTypes.STRING(10),
        allowNull: false,
        unique: false,
        references: {
            model: Usuario,
            key: 'rut',
        },
    },
    id_libro: {
        type: DataTypes.INTEGER(9),
        allowNull: false,
        unique: false,
        references: {
            model: Libro,
            key: 'id',
        },
    },
});

export default Reserva;