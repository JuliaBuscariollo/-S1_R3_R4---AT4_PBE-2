
import { Cliente } from "../models/Cliente.js";
import { Endereco } from "../models/Endereco.js";
import { Telefone } from "../models/Telefone.js";
import clienteRepository from "../repositories/clientesRepositories.js";
import axios from "axios";

const clienteController = {
    criar: async (req, res) => {
        try {

            const { nome, cpf, telefones, cep, numero, complemento } = req.body;

            const cepRegex = /^[0-9]{8}$/;
            if (!cepRegex.test(cep)) {
                return res.status(400).json({ message: 'Verifique o CEP informado' });
            }

            //chama a funcao
            const respApi = await consultaCep(cep);
            console.log(respApi);

            const novoCliente = Cliente.criar({
                nome,
                cpf
            });

            const endereco = Endereco.criar({
                uf: respApi.uf,
                cep,
                cidade: respApi.localidade,
                bairro: respApi.bairro,
                logradouro: respApi.logradouro,
                numero,
                complemento
            });

            const telefone = Telefone.criar({
                telefones
            });

            const result = await clienteRepository.criar(novoCliente, telefone, endereco);

            res.status(201).json({
                message: 'Cliente criado com sucesso',
                cliente: result,
                endereco: respApi
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    editar: async (req, res) => {
        try {
            const id = req.params.id;
            const idEnd = Number(req.query.idEnd);
            const idTel = Number(req.query.idTel);

            console.log(idEnd, idTel);


            const { nome, cpf, telefones, cep, numero, complemento } = req.body;

            //busca dados do CEP
            const respApi = await consultaCep(cep);

            //monta endereço completo
            const endereco = Endereco.alterar({
                cep,
                logradouro: respApi.logradouro,
                numero: numero,
                complemento: complemento,
                bairro: respApi.bairro,
                cidade: respApi.localidade,
                uf: respApi.uf,
                idEnd
            });

            // monta objeto cliente
            const clienteAtualizado = Cliente.alterar({
                id,
                nome,
                cpf
            });

            const telefoneAtual = Telefone.alterar({
                telefones,
                idTel
            });

            //chama repository
            const result = await clienteRepository.editar(clienteAtualizado, endereco, telefoneAtual);

            res.status(200).json({
                message: 'Cliente atualizado com sucesso',
                cliente: result
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    deletar: async (req, res) => {
        try {
            const id = req.params.id;
            const result = await clienteRepository.deletar(id);
            res.status(200).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },

    selecionar: async (req, res) => {
        try {
            const result = await clienteRepository.selecionar();
            res.status(200).json({ result });

        } catch (error) {
            console.log(error);
            res.status(500).json({
                message: 'Ocorreu um erro no servidor',
                errorMessage: error.message
            });
        }
    },
};

export default clienteController;



async function consultaCep(cep) {
    try {
        const respApi = await axios.get(`https://viacep.com.br/ws/${cep}/json/`);

        if (respApi.data.erro) {
            throw new Error('Cep não encontrado!');
        }

        return respApi.data;

    } catch (error) {
        console.error(error);
        throw new Error('Erro ao buscar o cep');
    }
}