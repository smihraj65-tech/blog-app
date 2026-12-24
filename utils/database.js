const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('blog_app', 'root', 'root', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false,
});

module.exports = sequelize;
