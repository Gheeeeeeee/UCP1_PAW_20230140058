const db = require('../database/db');

exports.getAllBooks = (callback) => {
  db.query('SELECT * FROM books', callback);
};

exports.getBookById = (id, callback) => {
  db.query('SELECT * FROM books WHERE id = ?', [id], (err, results) => {
    callback(err, results[0]);
  });
};

exports.createBook = (data, callback) => {
  db.query('INSERT INTO books (title, author, year) VALUES (?, ?, ?)', [data.title, data.author, data.year], callback);
};

exports.updateBook = (id, data, callback) => {
  db.query('UPDATE books SET title = ?, author = ?, year = ? WHERE id = ?', [data.title, data.author, data.year, id], callback);
};

exports.deleteBook = (id, callback) => {
  db.query('DELETE FROM books WHERE id = ?', [id], callback);
};