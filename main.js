import Logger from "./patterns/singleton/Logger.js";

import PedidoFactory from "./patterns/factory/pedidofactory.js";

import PixStrategy from "./patterns/strategy/PixStrategy.js";
import CartaoStrategy from "./patterns/strategy/CartaoStrategy.js";
import DinheiroStrategy from "./patterns/strategy/DinheiroStrategy.js";

import Cliente from "./patterns/observer/cliente.js";
import PedidoObservable from "./patterns/observer/pedidoobservable.js";


// Singleton
Logger.log("Sistema iniciado");


// Factory
const pedido = PedidoFactory.criarPedido("delivery");

Logger.log(`Pedido criado: ${pedido.tipo}`);


// Observer
const observable = new PedidoObservable();

const cliente1 = new Cliente("João");
const cliente2 = new Cliente("Maria");

observable.adicionar(cliente1);
observable.adicionar(cliente2);


// Strategy
const pagamento = new PixStrategy();

pagamento.pagar(pedido.valor);


// Atualização do pedido
observable.notificar("Pedido saiu para entrega");