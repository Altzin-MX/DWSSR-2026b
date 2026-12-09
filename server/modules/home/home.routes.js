// Importando modulos de express
import express from 'express';
import { renderHome, about } from "./home.controller.js"; //⭐
// Importando la accion que quiero enrutar

// Creando un enrutador de express
const homeRouter = express.Router();

// Enrutando Action Methods del controlador Home

// GET "/"
homeRouter.get('/', renderHome);

export default homeRouter;