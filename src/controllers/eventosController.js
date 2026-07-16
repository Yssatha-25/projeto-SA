import prisma from "../database/prismaClient.js";

export async function listarEventos(req, res) {
  const eventos = await prisma.evento.findMany();

  return res.status(200).json({
    sucesso: true,
    dados: eventos
  });
}

export async function criarEvento(req, res) {
  const { nome, descricao, data, local, vagas } = req.body;

  const novoEvento = await prisma.evento.create({
    data: {
      nome,
      data,
      descricao,
      local,
      vagas
    }
  });

  return res.status(201).json({
    sucesso: true,
    mensagem: "Evento criado com sucesso.",
    dados: novoEvento
  });
}

export async function atualizarEvento(req, res) {
  const { id } = req.params;
  const { nome, data, local, vagas } = req.body;

  const eventoAtualizado = await prisma.evento.update({
    where: {
      id: Number(id)
    },
    data: {
      nome,
      data,
      local,
      vagas
    }
  });

  return res.status(200).json({
    sucesso: true,
    mensagem: "Evento atualizado com sucesso.",
    dados: eventoAtualizado
  });
}

export async function deletarEvento(req, res) {
  const { id } = req.params;

  await prisma.evento.delete({
    where: {
      id: Number(id)
    }
  });

  return res.status(200).json({
    sucesso: true,
    mensagem: "Evento removido com sucesso."
  });
}