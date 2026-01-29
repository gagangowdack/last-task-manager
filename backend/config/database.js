// import mysql from 'mysql2/promise';

// const db = mysql.createPool({
//   host: 'localhost',          // local MySQL server
//   user: 'root',               // default MySQL user (change if different)
//   password: '',  // 🔴 MySQL Server password (NOT XAMPP)
//   database: 'task',     // must already exist
//   port: 3307,                 // default MySQL port
//   waitForConnections: true,
//   connectionLimit: 10,
//   queueLimit: 0,
// });

// export default db;

import mysql from 'mysql2/promise';

const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',        // ✅ empty for XAMPP default
  database: 'task',
  port: 3308,
});

export default db;




