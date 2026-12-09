import { loginRequest } from "../models/types/UserRequests";
import UserService from "../services/UserService";

export default class UserController {

    private userService: UserService;

    constructor() {
        this.userService = new UserService();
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

        return this.userService.login(requestValidado);
    }
}