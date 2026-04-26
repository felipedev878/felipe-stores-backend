const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'SUA_SENHA',
  database: 'felipe_stores'
});

module.exports = connection;