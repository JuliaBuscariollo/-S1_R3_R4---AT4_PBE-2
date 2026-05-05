import { Produto } from "../models/Produtos.js"
import produtoRepository from "../repositories/produtosRepositories.js";

const produtoController = {
   criar: async (req, res) => {
    try {
        const { idCategoria, nome, valor} = req.body;
        const caminhoImagem = req.file ? req.file.path : null;
        const produto = { idCategoria, nome, valor, caminhoImagem };
        const result = await produtoRepository.criar(produto);
        return res.status(201).json(result);

    } catch (error) {
        console.error(error);
        return res.status(500).json({ 
            message: 'Erro ao criar produto'
        });
    }
},
    editar: async (req, res) => {
        try {
            const id =req.params.id;
            const { idCategoria, nome, valor } = req.body;
            const caminhoImagem = null;
            const produto = Produto.alterar({idCategoria, nome, valor, caminhoImagem}, id);
            const result = await produtoRepository.editar(produto);
            res.status(200).json({result});

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Erro ao editar produto', errorMessage: error.message });
        }
    },
    deletar: async (req, res) => {
        try {
            const id = req.params.id;
            const result = await produtoRepository.delete(id);
            res.status(200).json({result});

        } catch (error) {
            console.log(error);
            res.status(500).json({message: 'Erro ao deletar produto', errorMessage: error.message});
        }
    },
    selecionar: async (req, res) => {
        try {
            const result = await produtoRepository.selecionar();
            res.status(200).json({result});

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: 'Erro ao buscar produtos', errorMessage: error.message});
        }
    },
    selecionarPorId: async (req, res) => {
        try {
            const id = req.params.id;
            const result = await produtoRepository.selecionarPorId(id);
            if (result.length === 0) {
                return res.status(404).json({ message: 'Produto não encontrado' });
            }

            res.status(200).json({result});

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Erro ao buscar produto',
                errorMessage: error.message
            });
        }
    },

};

export default produtoController;