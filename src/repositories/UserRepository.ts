import { PoolClient, QueryResult } from "pg";
import User from "../models/entities/Users";
import { UsuarioDB } from "../models/types/database/UsuarioDB";

export default class UserRepository {
    constructor(private readonly client: PoolClient) { }

     async procurarPorEmail(email: string): Promise<User | undefined> {
        try {
            const usuarioResult: QueryResult<UsuarioDB> =
                await this.client.query<UsuarioDB>(
                    `SELECT * FROM users WHERE email ILIKE $1`,
                    [email]
                )
            const usuarioRaw: UsuarioDB | undefined = usuarioResult.rows[0];
            if (!usuarioRaw) {
                return undefined;
            }
            const user = new User(usuarioRaw.email, usuarioRaw.senha, usuarioRaw.perfil, usuarioRaw.id);
            return user;
        } catch (error) {
            console.error(error);
            throw new Error('Erro ao conectar com o banco de dados');
        }
    }
}