const db = require('../config/db.config');
const Book = db.books;

// Créer un livre
exports.create = (req, res) => {
  const { title, description, publishedYear, genre, available, author } = req.body;
  if (!title || !author) {
    return res.status(400).send({ message: 'Le titre et l\'auteur sont obligatoires.' });
  }
  const newBook = new Book({ title, description, publishedYear, genre, available, author });
  newBook.save().then(data => {
    res.status(200).send({ message: 'Livre créé avec succès', data });
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la création du livre.' });
  });
};

// Liste de tous les livres (avec populate auteur)
exports.findAll = (req, res) => {
  const { title, authorId } = req.query;
  let filter = {};
  if (title)    filter.title    = { $regex: title, $options: 'i' };
  if (authorId) filter.author   = authorId;

  Book.find(filter).populate('author').then(data => {
    res.send(data);
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la récupération des livres.' });
  });
};

// Trouver un livre par ID
exports.findOne = (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).send({ message: 'ID requis.' });
  Book.findById(id).populate('author').then(data => {
    if (!data) return res.status(404).send({ message: 'Livre introuvable.' });
    res.send(data);
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la récupération.' });
  });
};

// Modifier un livre
exports.update = (req, res) => {
  const id = req.params.id;
  const { title, description, publishedYear, genre, available, author } = req.body;
  if (!id || !title) {
    return res.status(400).send({ message: 'ID et titre sont obligatoires.' });
  }
  Book.findByIdAndUpdate(id,
    { title, description, publishedYear, genre, available, author },
    { useFindAndModify: false }
  ).then(data => {
    if (!data) return res.status(404).send({ message: 'Livre introuvable.' });
    res.status(200).send({ message: 'Livre mis à jour avec succès.' });
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la mise à jour.' });
  });
};

// Supprimer un livre
exports.delete = (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).send({ message: 'ID requis.' });
  Book.findByIdAndDelete(id).then(data => {
    if (!data) return res.status(404).send({ message: 'Livre introuvable.' });
    res.status(200).send({ message: 'Livre supprimé avec succès.' });
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la suppression.' });
  });
};
