import { connection } from "../config/Database.js";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";

const clienteRepository = {
    criar: async (Clientes, telefone, endereco) => {

      const conn = await connection.getConnection();

try {

    await conn.beginTransaction();

    // cliente
    const sql = 'INSERT INTO clientes (nome, cpf) VALUES (?, ?);';

    const values = [
        Clientes.nome,
        Clientes.cpf
    ];

    const [rows] = await conn.execute(sql, values);

    // endereco
    const sql1 = `
        INSERT INTO enderecos
        (idCliente, logradouro, bairro, complemento, cidade, estado, cep, numero)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?);
    `;

    const values1 = [
        rows.insertId,
        endereco.logradouro,
        endereco.bairro,
        endereco.complemento,
        endereco.cidade,
        endereco.estado,
        endereco.cep,
        endereco.numero
    ];

    const [rows1] = await conn.execute(sql1, values1);

    // telefone
    const sqlTel = 'INSERT INTO telefones (idCliente, numero) VALUES (?, ?);';

    const values2 = [
        rows.insertId,
        telefone.numero
    ];

    const [rows2] = await conn.execute(sqlTel, values2);

    await conn.commit();

    return { rows, rows1, rows2 };

} catch (error) {

    await conn.rollback();

    console.log(error);

    throw new Error(error);

} finally {

    conn.release();

}
    },
    editar: async (Cliente, enderecos, telefones) => {

        console.log(telefones.telefone, telefones.id);

        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            const sql = 'UPDATE Clientes SET Nome = ?, cpf = ? WHERE id = ?;'
            const values = [Cliente.nome, Cliente.cpf, Cliente.id];
            const [rows] = await connection.execute(sql, values);

            const sql1 = 'UPDATE enderecos SET logradouro = ?, bairro = ?,complemento=?, cidade = ?, UF = ?, CEP=?, numero=? WHERE id= ?;'
            const values1 = [enderecos.logradouro, enderecos.bairro, enderecos.complemento, enderecos.cidade, enderecos.estado, enderecos.cep, enderecos.numero, enderecos.id];
            const [rows1] = await connection.execute(sql1, values1)

            const sql2 = 'UPDATE telefones SET telefone = ? WHERE id = ?;'
            const values2 = [telefones.numero, telefones.id];
            const [rows2] = await connection.execute(sql2, values2);

            return { rows, rows1, rows2 };

        } catch (error) {
            await conn.rollback();
            console.log(error);

            throw new Error(error);
        }
        finally {
            conn.release();
        }

    },
    deletar: async (id) => {
        const conn = await connection.getConnection();
        try {
            await conn.beginTransaction();

            const values = [id];
            const sql2 = 'DELETE FROM telefones WHERE idCliente = ?;';
            await connection.execute(sql2, values);

            const sql1 = 'DELETE FROM enderecos WHERE idCliente = ?;';
            await connection.execute(sql1, values);

            const sql = 'DELETE FROM clientes WHERE id = ?;';
            const [rows] = await connection.execute(sql, values);

            return { rows };

        } catch (error) {
            await conn.rollback();
            console.log(error);

            throw new Error(error);
        }
        finally {
            conn.release();
        }
    },
    selecionar: async (id) => {
        const sql = 'SELECT c.*, e.logradouro, e.bairro, e.cidade, e.estado, t.numero FROM clientes c INNER JOIN enderecos e ON e.idCliente = c.id INNER JOIN telefones t ON t.idCliente = c.id';
        const [rows] = await connection.execute(sql);
        return rows;
    },

}

export default clienteRepository;