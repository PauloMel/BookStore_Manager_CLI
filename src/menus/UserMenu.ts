import { Prompt } from "prompt-sync";
import UserController from "../controllers/UseContorller";

export default class UserMenu {
    private dicionario: {[ key: string]: Function } = {}
    private userController: UserController;

    constructor(private prompt: Prompt){
        this.userController = new UserController();
    }
    async executor(){

    }

    private async login(){
    }
}