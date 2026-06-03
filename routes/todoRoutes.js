
// ============================================
// 📄 FICHIER 12: routes/todoRoutes.js
// ============================================
/**
 * Routes CRUD des tâches (protégées par authentification)
 */

const express = require('express');
const router = express.Router();
const { body, param } = require('express-validator');
const todoController = require('../controllers/todoController');
const { validateRequest } = require('../middlewares/validateRequest');
const { authenticate } = require('../middlewares/authMiddleware');

// Toutes les routes nécessitent une authentification
router.use(authenticate);

/**
 * @swagger
 * /todos:
 *   get:
 *     summary: Récupérer toutes les tâches de l'utilisateur
 *     tags: [Tâches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: completed
 *         schema:
 *           type: boolean
 *         description: Filtrer par statut (complété ou non)
 *       - in: query
 *         name: priority
 *         schema:
 *           type: string
 *           enum: [low, medium, high]
 *         description: Filtrer par priorité
 *     responses:
 *       200:
 *         description: Liste des tâches
 *       401:
 *         description: Non authentifié
 */
router.get('/', todoController.getAllTodos);

/**
 * @swagger
 * /todos/{id}:
 *   get:
 *     summary: Récupérer une tâche spécifique
 *     tags: [Tâches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Détails de la tâche
 *       404:
 *         description: Tâche non trouvée
 */
router.get('/:id', [
  param('id').isInt().withMessage('ID invalide'),
  validateRequest
], todoController.getTodoById);

/**
 * @swagger
 * /todos:
 *   post:
 *     summary: Créer une nouvelle tâche
 *     tags: [Tâches]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               priority:
 *                 type: string
 *                 enum: [low, medium, high]
 *               dueDate:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Tâche créée
 */
router.post('/', [
  body('title')
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le titre doit contenir entre 3 et 100 caractères'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La description ne peut pas dépasser 500 caractères'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priorité invalide (low, medium, high)'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Format de date invalide'),
  validateRequest
], todoController.createTodo);

/**
 * @swagger
 * /todos/{id}:
 *   put:
 *     summary: Mettre à jour une tâche
 *     tags: [Tâches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *               completed:
 *                 type: boolean
 *               priority:
 *                 type: string
 *               dueDate:
 *                 type: string
 *     responses:
 *       200:
 *         description: Tâche mise à jour
 */
router.put('/:id', [
  param('id').isInt().withMessage('ID invalide'),
  body('title')
    .optional()
    .trim()
    .isLength({ min: 3, max: 100 })
    .withMessage('Le titre doit contenir entre 3 et 100 caractères'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('La description ne peut pas dépasser 500 caractères'),
  body('completed')
    .optional()
    .isBoolean()
    .withMessage('Le champ completed doit être un booléen'),
  body('priority')
    .optional()
    .isIn(['low', 'medium', 'high'])
    .withMessage('Priorité invalide'),
  body('dueDate')
    .optional()
    .isISO8601()
    .withMessage('Format de date invalide'),
  validateRequest
], todoController.updateTodo);

/**
 * @swagger
 * /todos/{id}:
 *   delete:
 *     summary: Supprimer une tâche
 *     tags: [Tâches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tâche supprimée
 */
router.delete('/:id', [
  param('id').isInt().withMessage('ID invalide'),
  validateRequest
], todoController.deleteTodo);

module.exports = router;
