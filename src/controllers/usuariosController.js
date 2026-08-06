
const usuarios = [];

export function listarUsuarios(req, res) {
    res.json(usuarios);
}

export function criarUsuario(req, res) {
    const { nome, email, senha, telefone, endereco, dataNascimento } = req.body;
    const usuario = {
        nome,
        email,
        senha,
        telefone,
        endereco,
        dataNascimento
    }
    
    usuarios.push(usuario);
    res.status(201).json({
        "sucesso": true,
        mensagem: "O Usuário foi criado com sucesso.",
        usuario
    })
}

export function atualizarUsuario(req, res) {
    const id = req.params.id;
    usuario[id] = req.body;
    res.json({
        "sucesso": true,
        mensagem: "Usuário encontrado",
    });
}

export function deletarUsuario(req, res) {
    const id = req.params.id;
    usuarios.splice(id, 1);
    res.json({
        "sucesso": true,
        mensagem: "Usuário removido"
    })
}