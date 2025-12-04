"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pg_1 = require("pg");
require('dotenv').config();
const pool = new pg_1.Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || '5432'),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});
pool.on('error', (err) => {
    console.error('Unexpected error on idle client', err);
});
pool
    .connect()
    .then((client) => {
    console.log('✅ Database connected');
    client.release();
})
    .catch((err) => {
    console.error('❌ Database connection failed:', err.message);
});
exports.default = pool;
//# sourceMappingURL=pool.js.map