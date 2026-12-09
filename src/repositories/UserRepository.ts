import { PoolClient } from "pg";
import User from "../models/entities/Users";

export default class UserRepository {
    constructor(private readonly client: PoolClient) {}

    procurarPorEmail(email: string): User {
        
    }