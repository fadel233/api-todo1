const authService = require('../services/authService');

/**
 * Inscription d'un nouvel utilisateur
 */
const register = async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    // Appel au service d'authentification
    const result = await authService.registerUser({
      username,
      email,
      password
    });

    res.status(201).json({
      status: 'success',
      message: 'Utilisateur créé avec succès',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Connexion d'un utilisateur
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Appel au service d'authentification
    const result = await authService.loginUser(email, password);

    res.status(200).json({
      status: 'success',
      message: 'Connexion réussie',
      data: result
    });
  } catch (error) {
    next(error);
  }
};

/**
 * Récupérer les informations de l'utilisateur connecté
 */
const getCurrentUser = async (req, res, next) => {
  try {
    res.status(200).json({
      status: 'success',
      data: {
        user: req.user
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  register,
  login,
  getCurrentUser
};
