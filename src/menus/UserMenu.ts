import { Prompt } from "prompt-sync";
import UserController from "../controllers/UserController";

type MenuAction = () => Promise<void> | void;

type MenuItem = {
    Label: string;
    action: MenuAction;
}    

export default class UserMenu {
    private itens: Record<string, MenuItem>;
    private userController: UserController;

    constructor(private prompt: Prompt){
        this.userController = new UserController();
        this.itens = {
            "0": {Label: "Sair para o Menu Principal", action: () => {console.log("Você escolheu sair...")}},
            "1": {Label: "Logar no sistema", action: () => this.login()}
        
        }
    }
    async executor() {
        let escolha: string;
        do {
            console.log("== Menu de Usuário ==");
            for (const [key, item] of Object.entries(this.itens)) {
                console.log(`${key} - ${item.Label}`);
            }
            escolha = this.prompt("Escolha uma opção: ").trim();
            const itenselecionado = this.itens[escolha];
            
            if (!itenselecionado) {
                console.log("Opção inválida");
                continue;
            }
            await itenselecionado.action();
        } while (escolha !== "0");
    }

    private async login(){
        console.log("== Entre com sua credenciais ==")
        const email = this.prompt("Digite seu Email: ")
        const senha = this.prompt("Digite sua Senha: ")
        await this.userController.login({email, senha})
           
    }
}