import express from "express";
import livroModel from "../models/livroModel.js";

export const listarTodosLivros = async (req, res) => {

  try {
    const livros = await livroModel.findAll();

    res.status(200).json({ mensagem: "Livros listados com sucesso", livros });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor", erro: error.message });
  }
};

export const CadastrarLivro = async (req , res) => {

    const {nome, nomeAutor, nomeDaCapa} = req.body;

    if(!nome){
        return res.status(400).json({mensagem: "nome invalido"})
    }

    if(!nomeAutor){
        return res.status(400).json({mensagem: "nome do autor invalido"})
    }

    if(!nomeDaCapa){
        return res.status(400).json({mensagem: "nome da capa invalida"})
    }

    const LivroNovoCadastrado = {
        nome,
        nomeAutor,
        nomeDaCapa
    }

    try {
        const LivroCadastrado = await livroModel.create(LivroNovoCadastrado);
        res.status(201).json({ mensagem: "usuario cadastrada com sucesso", LivroCadastrado });
    } catch (error) {
        res.status(500).json({ mensagem: "Erro interno no servidor ao cadastrar" });
    }
};

export const atualizarLivro = async (req, res) => {
    
  const { id } = req.params;
  const { nome, nomeAutor, nomeDaCapa } = req.body;

  if (!id) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  try {
    const livroExistente = await livroModel.findByPk(id);

    if (!livroExistente) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    livroExistente.nome = nome || livroExistente.nome;
    livroExistente.nomeAutor = nomeAutor || livroExistente.nomeAutor;
    livroExistente.nomeDaCapa = nomeDaCapa || livroExistente.nomeDaCapa;

    await livroExistente.save();

    res.status(200).json({ mensagem: "Livro atualizado com sucesso", livroAtualizado: livroExistente });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor ao atualizar", erro: error.message });
  }
};

export const deletarLivro = async (req, res) => {

  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  try {
    const livro = await livroModel.findByPk(id);

    if (!livro) {
      return res.status(404).json({ mensagem: "Livro não encontrado" });
    }

    await livro.destroy();

    res.status(200).json({ mensagem: "Livro deletado com sucesso" });
  } catch (error) {
    res.status(500).json({ mensagem: "Erro interno no servidor ao deletar", erro: error.message });
  }
};