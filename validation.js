/**
 * TechConnect — Cadastro Inteligente
 * js/validation.js
 *
 * Exercício 3: Validação em tempo real (blur/input)
 * Exercício 5: Indicador de força da senha
 * Exercício 6: Simulação de envio com loading e spinner
 *
 * Conceitos: DOM, Eventos JS, Condicionais, ES6+, Acessibilidade
 */

"use strict";

/* ================================================
   SELETORES DO DOM
================================================ */
const form           = document.getElementById("cadastroForm");
const inputNome      = document.getElementById("nome");
const inputEmail     = document.getElementById("email");
const inputSenha     = document.getElementById("senha");
const inputConfirmar = document.getElementById("confirmarSenha");
const submitBtn      = document.getElementById("submitBtn");
const submitText     = document.getElementById("submitText");
const spinner        = document.getElementById("spinner");
const successMsg     = document.getElementById("successMsg");
const successNome    = document.getElementById("successNome");

// Indicador de força
const passwordStrength = document.getElementById("passwordStrength");
const strengthFill     = document.getElementById("strengthFill");
const strengthLabel    = document.getElementById("strengthLabel");
const forcaDesc        = document.getElementById("senha-forca-desc");

// Botões mostrar/ocultar senha
const toggleSenha     = document.getElementById("toggleSenha");
const toggleConfirmar = document.getElementById("toggleConfirmar");

/* ================================================
   EXERCÍCIO 3 — FUNÇÕES DE VALIDAÇÃO ESPECÍFICAS
   Cada função retorna { valido: boolean, mensagem: string }
================================================ */

/**
 * Valida o campo Nome Completo.
 * Regras: não vazio, mínimo 3 chars, pelo menos 2 palavras, só letras.
 * @param {string} valor
 * @returns {{ valido: boolean, mensagem: string }}
 */
function validarNome(valor) {
  if (!valor.trim())
    return { valido: false, mensagem: "⚠️ Nome é obrigatório." };
  if (valor.trim().length < 3)
    return { valido: false, mensagem: "⚠️ Mínimo 3 caracteres." };
  if (!/^[A-Za-zÀ-ÿ\s]+$/.test(valor.trim()))
    return { valido: false, mensagem: "⚠️ Use apenas letras e espaços." };
  if (valor.trim().split(/\s+/).length < 2)
    return { valido: false, mensagem: "⚠️ Informe nome e sobrenome." };
  return { valido: true, mensagem: "" };
}

/**
 * Valida o campo E-mail.
 * @param {string} valor
 * @returns {{ valido: boolean, mensagem: string }}
 */
function validarEmail(valor) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!valor.trim())
    return { valido: false, mensagem: "⚠️ E-mail é obrigatório." };
  if (!regex.test(valor.trim()))
    return { valido: false, mensagem: "⚠️ Formato inválido. Ex: nome@email.com" };
  return { valido: true, mensagem: "" };
}

/**
 * Valida o campo Senha.
 * Regras: mínimo 8 chars, 1 letra maiúscula, 1 número.
 * @param {string} valor
 * @returns {{ valido: boolean, mensagem: string }}
 */
function validarSenha(valor) {
  if (!valor)
    return { valido: false, mensagem: "⚠️ Senha é obrigatória." };
  if (valor.length < 8)
    return { valido: false, mensagem: "⚠️ Mínimo 8 caracteres." };
  if (!/[A-Z]/.test(valor))
    return { valido: false, mensagem: "⚠️ Precisa ter pelo menos 1 letra maiúscula." };
  if (!/[0-9]/.test(valor))
    return { valido: false, mensagem: "⚠️ Precisa ter pelo menos 1 número." };
  return { valido: true, mensagem: "" };
}

/**
 * Valida a Confirmação de Senha.
 * Exercício 3: deve ser idêntica ao campo senha.
 * @param {string} valor
 * @returns {{ valido: boolean, mensagem: string }}
 */
function validarConfirmarSenha(valor) {
  if (!valor)
    return { valido: false, mensagem: "⚠️ Confirme sua senha." };
  if (valor !== inputSenha.value)
    return { valido: false, mensagem: "⚠️ As senhas não coincidem." };
  return { valido: true, mensagem: "" };
}

/* ================================================
   EXERCÍCIO 3 — FUNÇÃO GENÉRICA DE VALIDAÇÃO
   Aplica o estado visual (erro/sucesso) no campo.
================================================ */

/**
 * Valida um campo e atualiza classes e mensagens de erro.
 * @param {HTMLInputElement} input - O elemento input
 * @param {Function} funcaoValidadora - Função que retorna { valido, mensagem }
 * @returns {boolean} true se o campo é válido
 */
function validarCampo(input, funcaoValidadora) {
  const msgErro   = document.getElementById(input.id + "-error");
  const resultado = funcaoValidadora(input.value);

  if (!resultado.valido) {
    // Estado de erro
    input.classList.add("error");
    input.classList.remove("success");
    if (msgErro) msgErro.textContent = resultado.mensagem;
    input.setAttribute("aria-invalid", "true");
  } else {
    // Estado de sucesso
    input.classList.remove("error");
    input.classList.add("success");
    if (msgErro) msgErro.textContent = "";
    input.setAttribute("aria-invalid", "false");
  }

  return resultado.valido;
}

/* ================================================
   EXERCÍCIO 5 — INDICADOR DE FORÇA DA SENHA
   Calcula 4 níveis baseados em critérios progressivos.
================================================ */

/**
 * Calcula a força da senha com base em critérios acumulados.
 * Critérios: tamanho >= 8, letra maiúscula, número, caractere especial.
 * @param {string} valor
 * @returns {{ nivel: number, texto: string, classe: string }}
 */
function calcularForca(valor) {
  let pontos = 0;

  if (valor.length >= 8)         pontos++;  // critério 1: tamanho
  if (/[A-Z]/.test(valor))       pontos++;  // critério 2: maiúscula
  if (/[0-9]/.test(valor))       pontos++;  // critério 3: número
  if (/[^A-Za-z0-9]/.test(valor)) pontos++; // critério 4: caractere especial

  const niveis = [
    { texto: "Fraca",    classe: "fraca"    }, // 1 critério
    { texto: "Razoável", classe: "razoavel" }, // 2 critérios
    { texto: "Boa",      classe: "boa"      }, // 3 critérios
    { texto: "Forte",    classe: "forte"    }, // 4 critérios
  ];

  // Garante ao menos nível 0 quando há algo digitado
  const indice = Math.max(0, pontos - 1);
  return niveis[indice];
}

/**
 * Atualiza a barra de força visualmente.
 * @param {string} valor - Valor atual do campo senha
 */
function atualizarForca(valor) {
  if (!valor) {
    // Esconde o indicador quando o campo está vazio
    passwordStrength.classList.remove("visible");
    strengthFill.className = "strength-fill";
    strengthLabel.className = "strength-label";
    strengthLabel.textContent = "";
    forcaDesc.textContent = "";
    return;
  }

  const forca = calcularForca(valor);

  // Mostra o indicador
  passwordStrength.classList.add("visible");

  // Atualiza a barra (remove classes anteriores, adiciona a nova)
  strengthFill.className = `strength-fill ${forca.classe}`;
  strengthLabel.className = `strength-label ${forca.classe}`;
  strengthLabel.textContent = forca.texto;

  // Acessibilidade: descreve a força para leitores de tela
  forcaDesc.textContent = `Força da senha: ${forca.texto}`;
}

/* ================================================
   EXERCÍCIO 3 — EVENTOS BLUR E INPUT
================================================ */

// Nome: valida ao sair do campo (blur)
inputNome.addEventListener("blur", () => {
  validarCampo(inputNome, validarNome);
});

// Nome: revalida enquanto corrige o erro (input)
inputNome.addEventListener("input", () => {
  if (inputNome.classList.contains("error")) {
    validarCampo(inputNome, validarNome);
  }
});

// E-mail: valida ao sair do campo (blur)
inputEmail.addEventListener("blur", () => {
  validarCampo(inputEmail, validarEmail);
});

// E-mail: revalida enquanto corrige
inputEmail.addEventListener("input", () => {
  if (inputEmail.classList.contains("error")) {
    validarCampo(inputEmail, validarEmail);
  }
});

// Senha: valida a cada digitação (input) — exercício usa input para senha
inputSenha.addEventListener("input", () => {
  validarCampo(inputSenha, validarSenha);
  atualizarForca(inputSenha.value); // Exercício 5

  // Se a confirmação já foi preenchida, revalida junto
  if (inputConfirmar.value) {
    validarCampo(inputConfirmar, validarConfirmarSenha);
  }
});

// Senha: também valida ao sair
inputSenha.addEventListener("blur", () => {
  validarCampo(inputSenha, validarSenha);
});

// Confirmar senha: valida ao sair do campo (blur)
inputConfirmar.addEventListener("blur", () => {
  validarCampo(inputConfirmar, validarConfirmarSenha);
});

// Confirmar senha: revalida enquanto digita
inputConfirmar.addEventListener("input", () => {
  if (inputConfirmar.classList.contains("error")) {
    validarCampo(inputConfirmar, validarConfirmarSenha);
  }
});

/* ================================================
   BOTÕES MOSTRAR / OCULTAR SENHA (UX extra)
================================================ */

/**
 * Alterna a visibilidade de um campo de senha.
 * @param {HTMLInputElement} inputEl - Campo de senha
 * @param {HTMLButtonElement} btnEl  - Botão de toggle
 */
function toggleVisibilidade(inputEl, btnEl) {
  const estaOculta = inputEl.type === "password";
  inputEl.type = estaOculta ? "text" : "password";
  btnEl.textContent = estaOculta ? "🙈" : "👁";
  btnEl.setAttribute("aria-label", estaOculta ? "Ocultar senha" : "Mostrar senha");
  btnEl.setAttribute("aria-pressed", String(estaOculta));
}

toggleSenha.addEventListener("click", () => {
  toggleVisibilidade(inputSenha, toggleSenha);
});

toggleConfirmar.addEventListener("click", () => {
  toggleVisibilidade(inputConfirmar, toggleConfirmar);
});

/* ================================================
   EXERCÍCIO 6 — SUBMIT COM LOADING E FEEDBACK
================================================ */

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Valida todos os campos antes de prosseguir
  const nomeOk      = validarCampo(inputNome, validarNome);
  const emailOk     = validarCampo(inputEmail, validarEmail);
  const senhaOk     = validarCampo(inputSenha, validarSenha);
  const confirmarOk = validarCampo(inputConfirmar, validarConfirmarSenha);

  // Exercício 3: submit só funciona se todos os campos são válidos
  if (!nomeOk || !emailOk || !senhaOk || !confirmarOk) {
    // Foca o primeiro campo com erro (acessibilidade)
    const primeiroErro = [inputNome, inputEmail, inputSenha, inputConfirmar]
      .find((campo) => campo.classList.contains("error"));
    if (primeiroErro) primeiroErro.focus();
    return;
  }

  // Exercício 6: desabilita o botão e exibe spinner
  submitBtn.disabled = true;
  submitBtn.classList.add("loading");
  submitText.textContent = "Enviando...";

  // Exercício 6: simula chamada de API com setTimeout de 2 segundos
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Exibe mensagem de sucesso
  const primeiroNome = inputNome.value.trim().split(" ")[0];
  successNome.textContent = primeiroNome;
  successMsg.hidden = false;
  successMsg.focus();

  // Exercício 6: limpa o formulário
  form.reset();

  // Limpa estados visuais
  [inputNome, inputEmail, inputSenha, inputConfirmar].forEach((campo) => {
    campo.classList.remove("error", "success");
    campo.setAttribute("aria-invalid", "false");
  });

  // Esconde indicador de força
  passwordStrength.classList.remove("visible");
  strengthFill.className = "strength-fill";
  strengthLabel.textContent = "";
  forcaDesc.textContent = "";

  // Restaura o botão
  submitBtn.disabled = false;
  submitBtn.classList.remove("loading");
  submitText.textContent = "Criar Conta";
});
