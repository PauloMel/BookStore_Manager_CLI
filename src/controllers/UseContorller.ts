import { loginRequest } from "../models/types/UserRequests";
import UserService from "../services/UserService";

export default class UseController {
    private userService: UserService;
    
    constructor() {
        this.userService = new UserService();

    }

    async login(request: loginRequest): Promise<void> {
        if (!request.email.trim())
            throw new Error("Email inválido");
        if (!request.password.trim()) {
            throw new Error("Senha inválida");
        }
        return await this.userService.login(request);

    }
}
