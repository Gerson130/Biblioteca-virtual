import { Sequelize } from 'sequelize';
import mysql from 'mysql';

let db;

async function database() {
    try {
        var dbConnectionInfo = {
            host: "mysql_service",
            port: "3307",
            user: 'root',
            password: 'G3rzon23.',
            connectionLimit: 5,
            database: "biblioteca_virtual"
        };

        var dbConnection = mysql.createPool(dbConnectionInfo);

        dbConnection.on('connection', function (connection) {
            console.log('Conexión exitosa a la bd');

            connection.on('error', function (err) {
                console.error((new Date(), 'MySQL Error', err));
            });
        });

        if (db != null)
        {
            db.authenticate();
            db.sync();
            console.log('Sincronización exitosa');
        }
    } catch (error) {
        console.log('error...', error);
    }
}

    db = new Sequelize('biblioteca_virtual', 'root', '',{
        username: 'root',
        password: 'G3rzon23.',
        dialect: 'mysql',
        host: 'mysql_service',
        port: 3307,
        define:{timestamps:true},
    });

export default db;
export { database }