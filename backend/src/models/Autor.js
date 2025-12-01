import { DataTypes, Sequelize } from "sequelize";
import db from '../config/db.js';

const Autor = db.define("Autor", {
    id: {
        type: DataTypes.INTEGER(9),
        primaryKey: true, 
        autoIncrementIdentity:true,
        autoIncrement:true
    },
    nombre: {
        type: DataTypes.STRING(50),
        allowNull: false
    },
    nacionalidad: {
        type: DataTypes.STRING(20),
        allowNull: false
    }
});

export default Autor;