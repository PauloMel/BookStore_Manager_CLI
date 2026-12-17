export default class User {
    constructor (public email: string, public senha: string, public id?: number) {
    }
    public compare(senha: string): boolean {
        return this.senha === senha;
    }
}