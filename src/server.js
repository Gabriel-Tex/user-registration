import express from "express";
import User from "./models/User.js";
import Sequelize from "sequelize";
import config from "./config/database.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

const sequelize = new Sequelize(config);
User.init(sequelize);

app.use('/users', userRoutes);

sequelize.authenticate().then(() => {
    app.listen(PORT, () => {
        console.log(`Servidor rodando na porta ${PORT}`);
    })
}).catch( err => {
    console.error(err);
})
