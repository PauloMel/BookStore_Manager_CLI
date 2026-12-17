import { PoolClient } from "pg"; 
import { loginRequest } from "../models/types/UserRequests";
import UserRepository from "../repositories/UserRepository";

export default class UserService {
    private userRepository: UserRepository;
    
    constructor(client: PoolClient) {
        this.userRepository = new UserRepository(client);
    }

    async login(request: loginRequest): Promise <{ success: boolean, error?: string, message?: string }> {
        try {
        const usuarioEncontrado = await this.userRepository.procurarPorEmail(request.email);
        const logado = usuarioEncontrado.compare(request.senha);
        if (!logado) return { success: false, error: 'Usuário ou senha inválidos'};
        return { success: true, message: `Você está logado com o usuário de id: ${usuarioEncontrado.id}` }
       } catch (error) {
        console.error('Usuário não encontrado');
        return { success: false, error: "Usuário ou senha inválidos" };
        }
    }
}
