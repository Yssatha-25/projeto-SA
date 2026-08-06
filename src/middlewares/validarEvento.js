export function validarEvento(req, res, next){
    // lógica de validação do evento
    const {nome, descricao, data, local, vagas} = req.body;

    // verificar se o nome não é uma string ou está vazio
    if (typeof nome !== 'string' || nome.trim()===''){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "nome" é obrigatório e deve ser um texto.'
        });
    }

    // verficar se o nome tem pelo menos 3 caracteres
    if(nome.trim().length < 3){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "nome" deve conter pelo menos 3 caracteres.'
        });
    }

    // verificar se descrição é um texto
    if(descricao && typeof descricao !=='string'){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "descrição" deve ser um texto.'
        });
    }

    // verificar se a data é válida
    if(typeof data !=='string' || data.trim()===''){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "data" é obrigatório e deve ser uma data válida.'
        });
    }

    // verificar se o local não é uma string ou está vazio
    if (typeof local !== 'string' || local.trim()===''){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "local" é obrigatório e deve ser um texto.'
        });
    }
    
    // verificar sem local tem pelo menos 3 caracteres
    if(local.trim().length < 3){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "local" deve conter pelo menos 3 caracteres.'
        });
    }

    // verificar se vagas é um número inteiro e positivo
    if(typeof vagas !== 'number' || !Number.isInteger(vagas) || vagas < 0){
        return res.status(400).json({
            'sucesso': false,
            'mensagem': 'O campo "vagas" é obrigatório e deve ser zero ou mais.'
        })
    }

    next();
}