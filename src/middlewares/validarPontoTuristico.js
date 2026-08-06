
export function validarUsuario(req, res, next) {
    const { nome, cidade, endereco, bairro, categoria, descricao } = req.body

    if (!nome) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O nome é obrigatório.'
        })
    }

    if (!cidade) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'A cidade é obrigatória.'
        })
    }
    if (!endereco) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O endereço é obrigatório.'
        })
    }
    if (!bairro) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O bairro é obrigatório.'
        })
    }
    if (!categoria) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'A categoria é obrigatória.'
        })
    }
    if (!descricao) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'A descricao é obrigatória.'
        })
    }

    next();
}



