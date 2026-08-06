const pontosTuristicos = [];

export function listarPontosTuristicos(res) {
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