const Book = require('../models/Book');

exports.createBook = async (req, res) => {
  try {
    const { titulo, autor, anio, estado } = req.body;
    const book = await Book.create({ titulo, autor, anio, estado });
    res.status(201).json(book);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error creando el libro', error: err.message });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const { q, estado } = req.query;
    const filter = {};
    if (q) filter.$or = [
      { titulo: new RegExp(q, 'i') },
      { autor: new RegExp(q, 'i') }
    ];
    if (estado) filter.estado = estado;
    const books = await Book.find(filter).sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.getBook = async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

exports.updateBook = async (req, res) => {
  try {
    const updates = req.body;
    const book = await Book.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!book) return res.status(404).json({ message: 'No ha sido encontrado' });
    res.json(book);
  } catch (err) {
    console.error(err);
    res.status(400).json({ message: 'Error actualizando', error: err.message });
  }
};

exports.deleteBook = async (req, res) => {
  try {
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Eliminado' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
