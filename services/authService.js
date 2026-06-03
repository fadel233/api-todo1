
const jwt = require('jsonwebtoken');
const { User } = require('../models');

/**
 * Créer un token JWT
 */
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '24h' }
  );
};

/**
 * Enregistrer un nouvel utilisateur
 */
const registerUser = async (userData) => {
  // Créer l'utilisateur (le mot de passe sera hashé automatiquement)
  const user = await User.create(userData);

  // Générer un token JWT
  const token = generateToken(user.id);

  return {
    user,
    token
  };
};

/**
 * Connecter un utilisateur
 */
const loginUser = async (email, password) => {
  // Trouver l'utilisateur par email
  const user = await User.findOne({ where: { email } });

  if (!user) {
    const error = new Error('Email ou mot de passe incorrect');
    error.statusCode = 401;
    throw error;
  }

  // Vérifier le mot de passe
  const isPasswordValid = await user.comparePassword(password);

  if (!isPasswordValid) {
    const error = new Error('Email ou mot de passe incorrect');
    error.statusCode = 401;
    throw error;
  }

  // Vérifier si l'utilisateur est actif
  if (!user.isActive) {
    const error = new Error('Compte désactivé');
    error.statusCode = 403;
    throw error;
  }

  // Générer un token JWT
  const token = generateToken(user.id);

  return {
    user,
    token
  };
};

module.exports = {
  registerUser,
  loginUser,
  generateToken
};
