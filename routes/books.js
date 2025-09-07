const express = require('express');
const router = express.Router();
const bookCtrl = require('../controllers/bookController');
const auth = require('../middleware/authMiddleware');

/**
 * @swagger
 * tags:
 *   name: Libros
 *   description: Endpoints para gestión de libros
 */

/**
 * @swagger
 * /books:
 *   get:
 *     summary: Listar libros
 *     tags: [Libros]
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         description: Filtro por texto de búsqueda
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [disponible, reservado]
 *         description: Estado del libro
 *     responses:
 *       200:
 *         description: Lista de libros
 *       500:
 *         description: Error de servidor
 */
router.get('/', bookCtrl.getBooks);

/**
 * @swagger
 * /books/{id}:
 *   get:
 *     summary: Obtener un libro por ID
 *     tags: [Libros]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ID del libro
 *     responses:
 *       200:
 *         description: Libro encontrado
 *       404:
 *         description: Libro no encontrado
 */
router.get('/:id', bookCtrl.getBook);

/**
 * @swagger
 * /books:
 *   post:
 *     summary: Crear un nuevo libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - titulo
 *               - autor
 *               - anio
 *               - estado
 *             properties:
 *               titulo:
 *                 type: string
 *               autor:
 *                 type: string
 *               anio:
 *                 type: integer
 *               estado:
 *                 type: string
 *     responses:
 *       201:
 *         description: Libro creado
 */
router.post('/', auth, bookCtrl.createBook);

/**
 * @swagger
 * /books/{id}:
 *   put:
 *     summary: Actualizar un libro existente
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titulo:
 *                 type: string
 *               autor:
 *                 type: string
 *               anio:
 *                 type: integer
 *               estado:
 *                 type: string
 *     responses:
 *       200:
 *         description: Libro actualizado
 *       404:
 *         description: Libro no encontrado
 */
router.put('/:id', auth, bookCtrl.updateBook);

/**
 * @swagger
 * /books/{id}:
 *   delete:
 *     summary: Eliminar un libro
 *     tags: [Libros]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Libro eliminado
 *       404:
 *         description: Libro no encontrado
 */
router.delete('/:id', auth, bookCtrl.deleteBook);

module.exports = router;
