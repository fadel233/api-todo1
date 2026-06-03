const todoService = require('../services/todoService');

/**
 * Récupérer toutes les tâches de l'utilisateur connecté
 */
const getAllTodos = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { completed, priority } = req.query;

    // Filtres optionnels
    const filters = {};
    if (completed !== undefined) {
      filters.completed = completed === 'true';
    }
    if (priority) {
      filters.priority = priority;
    }

    const todos = await todoService.getAllTodos(userId, filters);

    res.status(200).json({
      status: 'success',
      results: todos.length,
      data: {
        todos
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Récupérer une tâche spécifique par ID
 */
const getTodoById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const todo = await todoService.getTodoById(id, userId);

    res.status(200).json({
      status: 'success',
      data: {
        todo
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Créer une nouvelle tâche
 */
const createTodo = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const todoData = {
      ...req.body,
      userId
    };

    const todo = await todoService.createTodo(todoData);

    res.status(201).json({
      status: 'success',
      message: 'Tâche créée avec succès',
      data: {
        todo
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Mettre à jour une tâche existante
 */
const updateTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    const updateData = req.body;

    const todo = await todoService.updateTodo(id, userId, updateData);

    res.status(200).json({
      status: 'success',
      message: 'Tâche mise à jour avec succès',
      data: {
        todo
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Supprimer une tâche
 */
const deleteTodo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    await todoService.deleteTodo(id, userId);

    res.status(200).json({
      status: 'success',
      message: 'Tâche supprimée avec succès',
      data: null
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};

