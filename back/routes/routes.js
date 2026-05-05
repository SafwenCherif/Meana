module.exports = app => {
  const router = require('express').Router();
  const bookController   = require('../controllers/book.controller');
  const authorController = require('../controllers/author.controller');

  // Routes Livres
  router.post('/books',        bookController.create);
  router.get('/books',         bookController.findAll);   // ?title=...&authorId=...
  router.get('/books/:id',     bookController.findOne);
  router.put('/books/:id',     bookController.update);
  router.delete('/books/:id',  bookController.delete);

  // Routes Auteurs
  router.post('/authors',       authorController.create);
  router.get('/authors',        authorController.findAll);
  router.get('/authors/:id',    authorController.findOne);
  router.put('/authors/:id',    authorController.update);
  router.delete('/authors/:id', authorController.delete);

  app.use('/api/', router);
};
