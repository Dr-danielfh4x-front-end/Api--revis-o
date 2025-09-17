import express from 'express';
import cors from 'cors';
import sequelize from './config/sequelize.js';
import livroRoutes from "./routes/livroRoutes.js";

//IMPORTAR TABELAS

//IMPORTAR ROTAS
app.use(livroRoutes);


try {
    await sequelize.authenticate();
    console.log('Conectado ao banco de dados com sucesso!');
    await sequelize.sync();
    console.log("todos os modelos foram sincronizados com sucesso!");
} catch (error) {
    console.error('Não foi possível conectar ao banco de dados:', error);
}

const app = express();

app.use(
    cors({
        origin: '*',
        methods: ['GET', 'POST', 'PUT' , 'DELETE'],
        credentials: true,
    })
);
app.use(express.json())


export default app;