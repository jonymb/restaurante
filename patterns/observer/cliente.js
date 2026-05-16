export default class Cliente {
    constructor(nome) {
        this.nome = nome;
    }

    atualizar(status) {
        console.log(`${this.nome} recebeu atualização: ${status}`);
    }
}