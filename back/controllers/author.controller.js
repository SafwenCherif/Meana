const db = require('../config/db.config');
const Author = db.authors;

// Créer un auteur
exports.create = (req, res) => {
  const { name, nationality, birthYear, bio } = req.body;
  if (!name) {
    return res.status(400).send({ message: 'Le nom de l\'auteur est obligatoire.' });
  }
  const newAuthor = new Author({ name, nationality, birthYear, bio });
  newAuthor.save().then(data => {
    res.status(200).send({ message: 'Auteur créé avec succès', data });
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la création de l\'auteur.' });
  });
};

// Liste de tous les auteurs
exports.findAll = (req, res) => {
  Author.find().then(data => {
    res.send(data);
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la récupération des auteurs.' });
  });
};

// Trouver un auteur par ID
exports.findOne = (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).send({ message: 'ID requis.' });
  Author.findById(id).then(data => {
    if (!data) return res.status(404).send({ message: 'Auteur introuvable.' });
    res.send(data);
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la récupération.' });
  });
};

// Modifier un auteur
exports.update = (req, res) => {
  const id = req.params.id;
  const { name, nationality, birthYear, bio } = req.body;
  if (!id || !name) {
    return res.status(400).send({ message: 'ID et nom sont obligatoires.' });
  }
  Author.findByIdAndUpdate(id, { name, nationality, birthYear, bio }, { useFindAndModify: false })
    .then(data => {
      if (!data) return res.status(404).send({ message: 'Auteur introuvable.' });
      res.status(200).send({ message: 'Auteur mis à jour avec succès.' });
    }).catch(err => {
      console.log(err);
      res.status(500).send({ message: 'Erreur lors de la mise à jour.' });
    });
};

// Supprimer un auteur
exports.delete = (req, res) => {
  const id = req.params.id;
  if (!id) return res.status(400).send({ message: 'ID requis.' });
  Author.findByIdAndDelete(id).then(data => {
    if (!data) return res.status(404).send({ message: 'Auteur introuvable.' });
    res.status(200).send({ message: 'Auteur supprimé avec succès.' });
  }).catch(err => {
    console.log(err);
    res.status(500).send({ message: 'Erreur lors de la suppression.' });
  });
};
