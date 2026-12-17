import { loginRequest } from "../models/types/UserRequests";
import UserService from "../services/UserService";
import { PoolClient } from "pg";

export default class UserController {
    private userService: UserService;

    constructor(client: PoolClient) {
        this.userService = new UserService(client);
    }

    async login(request: Record<string, unknown>): Promise<void> {

        const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (
            typeof request.email !== "string" ||
            !regexEmail.test(request.email.trim())
        ) {
            throw new Error("Email inválido");
        }

        if (
            typeof request.senha !== "string" ||
            !request.senha.trim()
        ) {
            throw new Error("Senha inválida");
        }

        const requestValidado: loginRequest = {
            email: request.email.trim(),
            senha: request.senha
        };

        const retorno = await this.userService.login(requestValidado);
        console.log(retorno);
    }
}