const { Sequelize } = require('sequelize');
const config = require('../config/database');

const env = process.env.NODE_ENV || 'development';
const dbConfig = config[env];

// Initialisation de Sequelize
const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging,
    pool: dbConfig.pool
  }
);

// Import des modèles
const User = require('./User')(sequelize);
const Todo = require('./Todo')(sequelize);

// ============================================
// RELATIONS ENTRE MODÈLES
// ============================================

// Un utilisateur peut avoir plusieurs tâches
User.hasMany(Todo, {
  foreignKey: 'userId',
  as: 'todos',
  onDelete: 'CASCADE'
});

// Une tâche appartient à un utilisateur
Todo.belongsTo(User, {
  foreignKey: 'userId',
  as: 'user'
});

// Export des modèles et de l'instance Sequelize
module.exports = {
  sequelize,
  Sequelize,
  User,
  Todo
};