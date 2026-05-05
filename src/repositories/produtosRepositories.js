import { connection } from "../config/Database.js";

const produtoRepository = {
    criar: async (produto) => {
        const sql = `INSERT INTO produtos (idCategoria, nome, valor, caminhoImagem) VALUES (?, ?, ?, ?);`;
        const values = [produto.idCategoria, produto.nome, produto.valor, produto.caminhoImagem];
        const [rows] = await connection.execute(sql, values);
        return rows;
    },
    editar: async (produto) => {
        const sql = `UPDATE produtos SET idCategoria = ?, nome = ?, valor = ?, caminhoImagem = ? WHERE id = ?;`;
        const values = [produto.idCategoria, produto.nome, produto.valor, produto.caminhoImagem, produto.id];
        const [rows] = await connection.execute(sql, values);
        return rows;
    },
    delete: async (id) => {
        const sql = 'DELETE FROM produtos WHERE id = ?;';
        const [rows] = await connection.execute(sql, [id]);
        return rows;
    },
    selecionar: async () => {
        const sql = `SELECT p.*, c.nome AS categoria FROM produtos p INNER JOIN categorias c ON p.idCategoria = c.id;`;
        const [rows] = await connection.execute(sql);
        return rows;
    },
    selecionarPorId: async (id) => {
    const sql = `
        SELECT p.*,  c.nome AS categoria  FROM produtos p  INNER JOIN categorias c 
        ON p.idCategoria = c.id
        WHERE p.id = ?;`;
    const [rows] = await connection.execute(sql, [id]);
    return rows;
},
};

export default produtoRepository;