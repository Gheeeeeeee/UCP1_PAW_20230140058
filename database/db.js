const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root', 
  password: '', 
  database: 'perpus_db' 
});

db.connect((err) => {
  if (err) {
    console.error('Koneksi database gagal:', err.message);
  } else {
    console.log('Tersambung ke database MySQL!');
  }
});

module.exports = db;