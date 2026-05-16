import Pedido from "../../models/Pedido.js";

export default class PedidoFactory {
    static criarPedido(tipo) {

        switch(tipo) {
            case "delivery":
                return new Pedido("Delivery", 50);

            case "balcao":
                return new Pedido("Balcão", 30);

            default:
                throw new Error("Tipo inválido");
        }
    }
}