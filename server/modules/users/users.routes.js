
import express from "express";

// Importando los controladores de usuarios
import { getUsers, login, logout, register } from "./users.controller.js";

// Creando el Router de Express
const router = express.Router();

// Definiendo las rutas para los usuarios

// GET '/users/login'
router.get("/login", login);

// GET '/users/logout'
router.get("/logout", logout);

// GET '/users/register'
router.get("/register", register);

// GET '/users'
router.get("/", getUsers);

// Exportando el router de usuarios
export default router;
