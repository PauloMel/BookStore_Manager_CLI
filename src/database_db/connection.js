"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.helloWorld = helloWorld;
const pg_1 = require("pg");
const pool = new pg_1.Pool({
    user: 'postgres',
    host: 'localhost',
    database: 'livraria',
    password: '123',
    port: 5432
});
async function helloWorld() {
    try {
        const result = await pool.query("SELECT 'Hello, Word!' As greeting");
        console.log(result.rows[0]?.greeting);
    }
    finally {
        await pool.end();
    }
}
//# sourceMappingURL=connection.js.map