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

    restaurantes.push(restaurante);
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