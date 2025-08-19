const Book = require('../models/bookModel');

exports.getBooks = (req, res) => {
  Book.getAllBooks((err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.render('books', { 
      books: rows, 
      query: req.query, 
      editId: req.query.edit 
    });
  });
};

exports.createBook = (req, res) => {
  Book.createBook(req.body, function(err) {
    if (err) return res.status(500).json({error: err.message});
    res.redirect('/books?message=Book+created');
  });
};

exports.updateBook = (req, res) => {
  Book.updateBook(req.params.id, req.body, function(err) {
    if (err) return res.status(500).json({error: err.message});
    res.redirect('/books?message=Book+updated');
  });
};

exports.deleteBook = (req, res) => {
  Book.deleteBook(req.params.id, function(err) {
    if (err) return res.status(500).json({error: err.message});
    res.redirect('/books?message=Book+deleted');
  });
};

exports.getBooksApi = (req, res) => {
  Book.getAllBooks((err, rows) => {
    if (err) return res.status(500).json({error: err.message});
    res.json(rows);
  });
};