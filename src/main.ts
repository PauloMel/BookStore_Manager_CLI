import { pool } from "./database_db/connection";
import runMigrations from "./database_db/runMigrations";
import promptSync = require("prompt-sync");
const prompt = promptSync ({sigint:true});
import UserMenu from "./menus/UserMenu";
import { PoolClient } from "pg";

(async function main(): Promise<void> {
    const client = await pool.connect();
    try {
        await runMigrations(client);
        await mainMenu(client);
    } catch (error) {   
        console.error('Erro ao executar o programa: ', error);
        
    } finally {
        await client.end();
    }
})(); 

async function mainMenu(client: PoolClient) {
    const userMenu = new UserMenu(prompt, client);
    await userMenu.executor();
}