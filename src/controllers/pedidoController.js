import pedidoRepository from "../repositories/pedidoRepositories.js";
import { ItensPedido } from "../models/ItensPedidos.js";
import { Pedido } from "../models/Pedidos.js";
import { StatusPedido } from "../enums/statusPedido.js";

const pedidoController = {
    criar: async (req, res) => {
        try {
            const { clienteId, itens } = req.body;
            // validações
            if (!clienteId) {
                return res.status(400).json({ error: "Cliente obrigatório"});
            }

            if (!Array.isArray(itens) || itens.length === 0) {
                return res.status(400).json({ error: "O pedido deve possuir itens" });
            }

            // cria itens
            const itensPedido = itens.map(item =>
                ItensPedido.criar({ produtoId: item.produtoId, quantidade: item.quantidade, valorItem: item.valorItem })
            );

            // calcula subtotal
            const subTotal =
                ItensPedido.calcularSubTotalItens(itensPedido);

            // cria pedido
            const pedido = Pedido.criar({ clienteId,  subTotal, status: StatusPedido.ABERTO });

            // salva
            const result = await pedidoRepository.criar( pedido, itensPedido );
            return res.status(201).json(result);

        } catch (error) {

            console.log(error);

            return res.status(500).json({
                error: error.message
            });
        }
    },
    selecionar: async (req, res) => {
        try {
            const result =
                await pedidoRepository.selecionar();

            return res.status(200).json(result);

        } catch (error) {

            return res.status(500).json({ error: error.message });
        }
    },
    editar: async (req, res) => {

        try {
            const id = req.params.id;
            const { status } = req.body;

            if (!status) {
                return res.status(400).json({  error: "Status obrigatório" });
            }

            // valida enum
            if (!Object.values(StatusPedido).includes(status)) {
                return res.status(400).json({error: "Status inválido"});
            }

            const pedido = Pedido.editar({
                clienteId: null,
                subTotal: null,
                status
            }, id);

            const result =
                await pedidoRepository.editarStatus(pedido);

            return res.status(200).json(result);

        } catch (error) {
            console.log(error);

            return res.status(500).json({ error: error.message});
        }
    },
    adicionarItem: async (req, res) => {
        try {
            const pedidoId = req.params.id;

            const {produtoId, quantidade, valorItem} = req.body;

            // validações
            if (!produtoId) {
                return res.status(400).json({
                    error: "Produto obrigatório"
                });
            }

            if (quantidade <= 0) {
                return res.status(400).json({
                    error: "Quantidade inválida"
                });
            }

            if (valorItem <= 0) {
                return res.status(400).json({
                    error: "Valor inválido"
                });
            }

            const item = ItensPedido.criar({produtoId, quantidade, valorItem });

            const result =
                await pedidoRepository.adicionarItem( pedidoId, item );

            return res.status(200).json(result);

        } catch (error) {
            return res.status(500).json({ error: error.message });
        }
    },
    editarItem: async (req, res) => {
        try {
            const { itemId } = req.params;
            const { quantidade } = req.body;

            if (!quantidade || quantidade <= 0) {
                return res.status(400).json({ error: "Quantidade inválida" });
            }
            const result =
                await pedidoRepository.editarItem(itemId, quantidade);
            return res.status(200).json(result);

        } catch (error) {
            return res.status(500).json({error: error.message });
        }
    },
    deletarItem: async (req, res) => {
        try {
            const { itemId } = req.params;
            const result =await pedidoRepository.deletarItem(itemId);
            return res.status(200).json(result);

        } catch (error) {
            return res.status(500).json({ error: error.message});
        }
    },
    deletar: async (req, res) => {
        try {
            const id = req.params.id;
            const result = await pedidoRepository.deletar(id);

            return res.status(200).json(result);

        } catch (error) {
            console.log(error);

            return res.status(500).json({error: error.message });
        }
    }
};

export default pedidoController;