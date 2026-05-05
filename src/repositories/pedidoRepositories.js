import { connection } from "../config/Database.js";

const pedidoRepository = {
    criar: async (pedido, itens) => {
        console.log(pedido.clienteId, pedido.status, pedido.subtotal);
        
        const conn = await connection.getConnection();
        try {

            await conn.beginTransaction();

            // validações
            if (!pedido.clienteId) { throw new Error("Cliente obrigatório"); }

            if (!Array.isArray(itens) || itens.length === 0) { throw new Error("O pedido precisa possuir itens"); }

            // cria pedido
            const [resultPedido] = await conn.execute(
                ` INSERT INTO pedidos (ClienteId, SubTotal, Status) VALUES (?, ?, ?) `,
                [pedido.clienteId, pedido.status || pedido.subtotal]
            );

            const pedidoId = resultPedido.insertId;

            // adiciona itens
            for (const item of itens) {

                if (item.quantidade <= 0) { throw new Error("Quantidade inválida"); }

                if (item.valorItem <= 0) { throw new Error("Valor do item inválido"); }

                await conn.execute(
                    `INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?)`,

                    [pedidoId, item.produtoId, item.quantidade, item.valorItem]
                );
            }
            await conn.commit();

            return { message: "Pedido criado com sucesso", pedidoId };
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },
    selecionar: async () => {
        const [rows] = await connection.execute(
            ` SELECT p.Id AS pedidoId, p.ClienteId, p.SubTotal, p.Status, p.DataCad,
 i.Id AS itemId, i.ProdutoId, i.Quantidade, i.ValorItem FROM pedidos p INNER JOIN itens_pedidos i ON i.PedidoId = p.Id ORDER BY p.Id DESC ` );
        return rows;
    },
    editar: async (pedido) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            if (!pedido.id) { throw new Error("Id do pedido obrigatório"); }

            await conn.execute(
                ` UPDATE pedidos SET Status = ? WHERE Id = ? `,
                [ pedido.status, pedido.id ]);

            await conn.commit();
            return { message: "Pedido atualizado com sucesso"  };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },
    editarStatus: async (pedido) => {
        const [result] = await connection.execute(
            ` UPDATE pedidos SET Status = ? WHERE Id = ? `,
            [ pedido.status, pedido.id ]
        );
        return { message: "Status atualizado com sucesso", result };
    },
    adicionarItem: async (pedidoId, item) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();
            await conn.execute( ` INSERT INTO itens_pedidos (PedidoId, ProdutoId, Quantidade, ValorItem) VALUES (?, ?, ?, ?)`,
                [ pedidoId, item.produtoId, item.quantidade, item.valorItem]
            );
   const [rows] = await conn.execute('SELECT SUM(Quantidade * ValorItem) AS subtotal FROM itens_pedidos WHERE PedidoId = ?',[pedidoId]);

            const subtotal = rows[0].subtotal || 0;

            await conn.execute('UPDATE pedidos SET SubTotal = ? WHERE Id = ?',[subtotal, pedidoId]);
            await conn.commit();
            return { message: "Item adicionado com sucesso" };
        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },
    editarItem: async (itemId, quantidade) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            if (quantidade <= 0) {throw new Error("Quantidade inválida");}

            await conn.execute(
                ` UPDATE itens_pedidos SET Quantidade = ? WHERE Id = ? `, [quantidade, itemId] );

            const [pedido] = await conn.execute(
                ` SELECT PedidoId FROM itens_pedidos WHERE Id = ? `, [itemId]);

            if (!pedido.length) {throw new Error("Item não encontrado");}

            const pedidoId = pedido[0].PedidoId;

                      const [rows] = await conn.execute(
                'SELECT SUM(Quantidade * ValorItem) AS subtotal FROM itens_pedidos WHERE PedidoId = ?'[pedidoId]
            );

            const subtotal = rows[0].subtotal || 0;

            await conn.execute(
                'UPDATE pedidos SET SubTotal = ? WHERE Id = ?', [subtotal, pedidoId]);
            await conn.commit();
            return { message: "Item atualizado com sucesso" };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },

    deletarItem: async (itemId) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            const [pedido] = await conn.execute(` SELECT PedidoId FROM itens_pedidos WHERE Id = ? `, [itemId]);

            if (!pedido.length) { throw new Error("Item não encontrado");}

            const pedidoId = pedido[0].PedidoId;

            await conn.execute(
                ` DELETE FROM itens_pedidos WHERE Id = ? `, [itemId] );

                   const [rows] = await conn.execute(
                'SELECT SUM(Quantidade * ValorItem) AS subtotal FROM itens_pedidos WHERE PedidoId = ?',
                [pedidoId]
            );
            const subtotal = rows[0].subtotal || 0;

            await conn.execute(
                'UPDATE pedidos SET SubTotal = ? WHERE Id = ?',
                [subtotal, pedidoId]
            );

            await conn.commit();
            return { message: "Item removido com sucesso" };

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    },
    deletar: async (id) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();
            await conn.execute(` DELETE FROM itens_pedidos WHERE PedidoId = ?`,[id]);

            await conn.execute( ` DELETE FROM pedidos WHERE Id = ? `, [id]);
            await conn.commit();

            return {message: "Pedido deletado com sucesso"};

        } catch (error) {
            await conn.rollback();
            throw error;
        } finally {
            conn.release();
        }
    }
};

export default pedidoRepository;