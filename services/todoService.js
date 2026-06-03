const { Todo } = require('../models');
const { Op } = require('sequelize');

/**
 * Récupérer toutes les tâches d'un utilisateur avec filtres
 */
const getAllTodos = async (userId, filters = {}) => {
  const whereClause = { userId };

  // Ajouter les filtres si présents
  if (filters.completed !== undefined) {
    whereClause.completed = filters.completed;
  }

  if (filters.priority) {
    whereClause.priority = filters.priority;
  }

  const todos = await Todo.findAll({
    where: whereClause,
    order: [
      ['createdAt', 'DESC']
    ]
  });

  return todos;
};

/**
 * Récupérer une tâche par ID
 */
const getTodoById = async (todoId, userId) => {
  const todo = await Todo.findOne({
    where: {
      id: todoId,
      userId
    }
  });

  if (!todo) {
    const error = new Error('Tâche non trouvée');
    error.statusCode = 404;
    throw error;
  }

  return todo;
};

/**
 * Créer une nouvelle tâche
 */
const createTodo = async (todoData) => {
  const todo = await Todo.create(todoData);
  return todo;
};

/**
 * Mettre à jour une tâche
 */
const updateTodo = async (todoId, userId, updateData) => {
  // Vérifier que la tâche existe et appartient à l'utilisateur
  const todo = await getTodoById(todoId, userId);

  // Mettre à jour
  await todo.update(updateData);

  return todo;
};

/**
 * Supprimer une tâche
 */
const deleteTodo = async (todoId, userId) => {
  // Vérifier que la tâche existe et appartient à l'utilisateur
  const todo = await getTodoById(todoId, userId);

  // Supprimer
  await todo.destroy();

  return true;
};

module.exports = {
  getAllTodos,
  getTodoById,
  createTodo,
  updateTodo,
  deleteTodo
};