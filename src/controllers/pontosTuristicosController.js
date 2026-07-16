const pontosTuristicos = [];

export function listarPontosTuristicos(req, res) {
    res.json(pontosTuristicos);
}

export function criarPontoTuristico(req, res) {
    const { nome, cidade, endereco, bairro, categoria, descricao } = req.body;
    const pontoTuristico = {
        nome,
        cidade,
        endereco,
        bairro,
        categoria, 
        descricao
    }
    if (!nome) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "O nome é obrigatório."
        })
    }

    if (!cidade) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "A cidade é obrigatória."
        })
    }
    if (!endereco) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "O endereço é obrigatório."
        })
    }
    if (!bairro) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "O bairro é obrigatório."
        })
    }
    if (!categoria) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "A categoria é obrigatória."
        })
    }
    if (!descricao) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "A descricao é obrigatória."
        })
    }

    pontosTuristicos.push(pontoTuristico);
    res.status(201).json({
        "sucesso": true,
        mensagem: "O ponto turístico foi criado com sucesso.",
        pontoTuristico
    })
}

export function atualizarPontoTuristico(req, res) {
    const id = req.params.id;
    pontoTuristico[id] = req.body;
    res.json({
        "sucesso": true,
        mensagem: "Ponto turístico encontrado",
    });
}

export function deletarPontoTuristico(req, res) {
    const id = req.params.id;
    pontosTuristicos.splice(id, 1);
    res.json({
        "sucesso": true,
        mensagem: "Ponto turístico removido"
    })
}