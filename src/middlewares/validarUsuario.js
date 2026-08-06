export function validarUsuario(req, res, next) {
    const { nome, email, senha, telefone, endereco, dataNascimento } = req.body
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const data = new Date(dataNascimento)

    if (!nome || typeof nome !== 'string') {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O campo "nome" é obrigatório e deve ser preenchido com um texto.'
        })
    }
    if (!email || typeof email !== 'string') {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O campo "nome" é obrigatório e deve ser preenchido com um texto.'
        })
    }
    if (!regexEmail.test(email)) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'Email inválido.'
        })
    }
    if (!senha || typeof senha !== 'string') {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O campo "senha" é obrigatório e deve ser preenchido com um texto.'
        })
    }
    if (!telefone) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'o campo "telefone" é obrigatório.'
        })
    }
    if (isNaN(telefone) || telefone.trim().length < 8 || telefone.trim().length > 13) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'Telefone inválido.'
        })
    }
    if (!endereco || typeof endereco !== 'string') {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O campo "endereço" é obrigatório e deve ser preenchido com um texto.'
        })
    }
    if (endereco.trim().length < 10) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'Endereço inválido.'
        })
    }
    if (!dataNascimento) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'O campo "data de nascimento" é obrigatório.'
        })
    }
    if (isNaN(data.getTime())) {
        return res.status(400).json({
            'sucesso': false,
            'erro': 'Data de nascimento inválida.'
        })
    }

    next();
}