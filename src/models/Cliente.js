export class Cliente {
    #id;
    #nome;
    #cpf;
    #dataCad;

    constructor(CNome, CCpf, CId) {
        this.nome = CNome;
        this.cpf = CCpf;
        this.id = CId;
    }

    get id() {
        return this.#id;
    }
    set id(value) {
        this.#validarId(value);
        this.#id = value;
    }

    get nome() {
        return this.#nome;
    }
    set nome(value) {
        this.#validarNome(value);
        this.#nome = value;
    }

    get cpf() {
        return this.#cpf;
    }
    set cpf(value) {
        if (value === undefined || value === null) {
            throw new Error('CPF não informado');
        }
        const cpfLimpo = String(value).replace(/\D/g, '');
        this.#cpf = cpfLimpo;
    }

    // get cep() {
    //     return this.#cep;
    // }
    // set cep(value) {
    //     if (value === undefined || value === null) {
    //         throw new Error('CEP não informado');
    //     }
    //     const cepLimpo = String(value).replace(/\D/g, '');
    //     this.#validarCep(cepLimpo);
    //     this.#cep = cepLimpo;
    // }

    // get endereco() {
    //     return this.#endereco;
    // }
    // set endereco(value) {
    //     this.#endereco = value;
    // }

    // get telefones() {
    //     return this.#telefones;
    // }
    // set telefones(values) {
    //     if (!Array.isArray(values) || values.length === 0) {
    //         throw new Error('Informe pelo menos um telefone');
    //     }

    //     const telefonesValidos = values.map(value => {
    //         if (value === undefined || value === null) {
    //             throw new Error('Telefone não informado');
    //         }

    //         const telefoneLimpo = String(value).replace(/\D/g, '');
    //         this.#validarTelefone(telefoneLimpo);
    //         return telefoneLimpo;
    //     });

    //     this.#telefones = telefonesValidos;
    // }

    get dataCad() {
        return this.#dataCad;
    }

    #validarId(value) {
        if (value && value <= 0) {
            throw new Error('Verifique o ID informado');
        }
    }

    #validarNome(value) {
        if (!value || value.trim().length < 3 || value.trim().length > 100) {
            throw new Error('Nome deve ter entre 3 e 100 caracteres');
        }
    }

    // #validarCpf(value) {
    //     const cpfRegex = /^[0-9]{11}$/;
    //     if (!cpfRegex.test(value)) {
    //         throw new Error('CPF inválido (use 11 números)');
    //     }
    // }

    // #validarCep(value) {
    //     const cepRegex = /^[0-9]{8}$/;
    //     if (!cepRegex.test(value)) {
    //         throw new Error('CEP inválido (use 8 números)');
    //     }
    // }

    // #validarTelefone(value) {
    //     const telefoneRegex = /^[0-9]{10,11}$/;
    //     if (!telefoneRegex.test(value)) {
    //         throw new Error('Telefone inválido (10 ou 11 números)');
    //     }
    // }

    static criar(dados) {
        return new Cliente(
            dados.nome,
            dados.cpf,
            dados.cep,
            dados.endereco,
            dados.telefones,
            null
        );
    }

    static alterar(dados) {
        return new Cliente(
            dados.nome,
            dados.cpf,
            dados.id
        );
    }
}