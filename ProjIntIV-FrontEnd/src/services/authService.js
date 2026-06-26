import api from './api';

export async function loginUsuario(email, senha) {
  return api.post('/api/usuarios/login', { email, senha });
}

export async function cadastrarUsuario(nome, email, telefone, senha) {
  return api.post('/api/usuarios/cadastro', { nome, email, telefone, senha });
}

export async function loginGuia(email, senha) {
  return api.post('/api/guias/login', { email, senha });
}

export async function cadastrarGuia(dados) {
  return api.post('/api/guias/cadastro', dados);
}
