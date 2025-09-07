const express = require('express');
const router = express.Router();
const authCtrl = require('../controllers/authController');

/**
 * @swagger
 * tags:
 *   name: Autenticación
 *   description: Endpoints para la autenticacion de usuarios
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Nombre de usuario
 *               password:
 *                 type: string
 *                 description: Contraseña
 *     responses:
 *       201:
 *         description: Usuario creado
 *       400:
 *         description: Usuario y contraseña requeridos
 *       409:
 *         description: Usuario existente
 *       500:
 *         description: Error de servidor
 */
router.post('/register', authCtrl.register);

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login de usuario
 *     tags: [Autenticación]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - username
 *               - password
 *             properties:
 *               username:
 *                 type: string
 *                 description: Nombre de usuario
 *               password:
 *                 type: string
 *                 description: Contraseña
 *     responses:
 *       200:
 *         description: Usuario logueado exitosamente
 *       400:
 *         description: Usuario y contraseña requeridos
 *       401:
 *         description: Credenciales inválidas
 *       500:
 *         description: Error de servidor
 */
router.post('/login', authCtrl.login);

module.exports = router;
