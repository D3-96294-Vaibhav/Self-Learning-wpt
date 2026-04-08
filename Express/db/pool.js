const mysql2 = require('mysql2/promise');

const pool = mysql2.createPool({
    host : 'localhost',
    user : 'D1_96418_Rajvardhan',
    password : 'Raj123',
    database : 'classwork'
});

module.exports = pool