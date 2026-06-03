const express = require('express');
const router = express.Router();

const authRoutes = require('./authRoutes');
const todoRoutes = require('./todoRoutes');

// Routes d'authentification
router.use('/auth', authRoutes);

// Routes des tâches (protégées par authentification)
router.use('/todos', todoRoutes);

module.exports = router;
