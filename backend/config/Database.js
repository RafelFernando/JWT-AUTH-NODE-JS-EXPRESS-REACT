import {Sequelize} from "sequelize";

const db = new Sequelize('jwt_authdb', 'root', '', {
    host: "localhost",
    dialect: "mysql"
})

export default db;