
import express from "express";

// Importando los controladores de proyectos
import { showDashboard, showCreateForm } from "./project.controller.js";

// Inicializando el router
const router = express.Router();

// GET '/projects'
router.get("/", showDashboard);

// GET '/projects/create'
router.get("/create", showCreateForm);

export default router;
