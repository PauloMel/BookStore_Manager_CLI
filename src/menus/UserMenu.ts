import { Prompt } from "prompt-sync";
import UserController from "../controllers/UserController";
import { PoolClient } from "pg";
import { Menu } from "./Menu";

export default class UserMenu extends Menu {
    private userController: UserController;
    private usuarioLogado: { id: number, perfil: string } | undefined;

    constructor(prompt: Prompt, client: PoolClient) {
        const itens = {
            "0": { label: "Sair para o menu principal", action: () => { console.log("Você escolheu sair"); } },
            "1": { label: "Logar no sistema", action: () => this.login() },
            
        }
        super(prompt, itens, "Menu do Usuário")
        this.usuarioLogado = undefined;
        this.userController = new UserController(client);
    }
    async executor(): Promise<void> {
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
        return
    }

    private async login(){
        console.log("== Entre com sua credenciais ==")
        const email = this.prompt("Digite seu Email: ")
        const senha = this.prompt("Digite sua Senha: ")
        await this.userController.login({email, senha})
           
    }
}