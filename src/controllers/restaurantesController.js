const restaurantes = [];

export function listarRestaurantes(req, res) {
    res.json(restaurantes);
}

export function criarRestaurante(req, res) {
    const { nome, tempoEntrega, retirada, categoria } = req.body;
    const restaurante = {
        nome,
        tempoEntrega,
        retirada,
        categoria
    }
    if (!nome) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "O nome é obrigatório."
        })
    }

    if (!categoria) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "A categoria é obrigatória."
        })
    }
    if (!tempoEntrega || tempoEntrega < 0) {
        return res.status(400).json({
            "sucesso": false,
            "erro": "O tempo de entrega é obrigatório e deve ser maior que 0."
        })
    }

    filmes.push(restaurante);
    res.status(201).json({
        "sucesso": true,
        mensagem: "O restaurante foi criado com sucesso.",
        restaurante
    })
}

export function atualizarRestaurante(req, res) {
    const id = req.params.id;
    restaurante[id] = req.body;
    res.json({
        "sucesso": true,
        mensagem: "Restaurante encontrado",
    });
}

export function deletarRestaurante(req, res) {
    const id = req.params.id;
    restaurantes.splice(id, 1);
    res.json({
        "sucesso": true,
        mensagem: "Restaurante removido"
    })
}