export default class PedidoObservable {

    constructor() {
        this.clientes = [];
    }

    adicionar(cliente) {
        this.clientes.push(cliente);
    }

    notificar(status) {
        this.clientes.forEach(cliente => {
            cliente.atualizar(status);
        });
    }
}