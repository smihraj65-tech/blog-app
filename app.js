const path = require('path');
const express = require('express');
const cors = require('cors');
const sequelize = require('./utils/database');
const Blog = require('./models/Blog');
const Comment = require('./models/Comment');
const blogRoutes = require('./routes/blogRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

Blog.hasMany(Comment, { foreignKey: 'blogId', onDelete: 'CASCADE' });
Comment.belongsTo(Blog, { foreignKey: 'blogId' });

app.use('/api', blogRoutes);

sequelize
  .sync()
  .then(() => {
    app.listen(3000, () => {
      console.log('Server running on http://localhost:3000');
    });
  })
  .catch((err) => {
    console.error('Database sync error:', err);
  });
