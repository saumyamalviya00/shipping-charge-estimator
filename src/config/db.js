const mysql = require('mysql2/promise');

const db = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Saumya@123',
  database: 'jumbotail_db'
});

module.exports = db;
