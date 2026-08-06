
export function validarRestaurante() {
    const { nome, tempoEntrega, retirada, categoria } = req.body

    if (!nome) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O nome é obrigatório.'
        })
    }

    if (!categoria) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'A categoria é obrigatória.'
        })
    }
    if (!tempoEntrega || tempoEntrega < 0) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O tempo de entrega é obrigatório e deve ser maior que 0.'
        })
    }
    if(!retirada || typeof retirada !== 'string'){
        return res.status(400).json({
            
        })
    }

    next();
}

