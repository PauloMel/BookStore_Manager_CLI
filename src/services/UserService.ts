import { PollClient } from "pg"; 
import { loginRequest } from "../models/types/UserRequests";

export default class UserService {
    private userRepository: UserRepository;
    
    constructor(client: PollClient) {
        this.userRepository = new UserRepository(client);
    }

    async login(request: loginRequest) {
    }
}