# 🚀 Cadastro Inteligente — TechConnect

Formulário de cadastro de usuários moderno, responsivo e com validação em tempo real.

Projeto desenvolvido como atividade prática da disciplina **Desenvolvimento Front-End** — Fametro, Professor Jean Holguim.

---

## 📋 Sobre o Projeto

A startup TechConnect estava perdendo 40% dos clientes por uma experiência de cadastro ruim. Este projeto reescreve o sistema de cadastro com foco em:

- **UX/UI moderna** com feedbacks visuais claros
- **Validação em tempo real** sem depender da validação nativa do browser
- **Acessibilidade** com `aria-*`, foco gerenciado e mensagens para leitores de tela
- **Responsividade** testada em mobile (375px)

---

## 🗂️ Estrutura de Arquivos

```
cadastro-inteligente/
├── index.html          # Estrutura semântica do formulário
├── css/
│   └── style.css       # Estilos, responsividade e animações
├── js/
│   └── validation.js   # Toda a lógica de validação e interatividade
└── README.md
```

---

## ✅ Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| Validação em tempo real | Erros aparecem ao sair do campo (`blur`) |
| Mensagens contextuais | Cada campo tem seu próprio tipo de erro |
| Campo senha segura | Exige 8+ chars, maiúscula e número |
| Confirmar senha | Compara com o campo senha em tempo real |
| Indicador de força | Barra animada: Fraca / Razoável / Boa / Forte |
| Mostrar/ocultar senha | Botão de toggle com feedback de acessibilidade |
| Loading no submit | Spinner + texto "Enviando..." por 2 segundos |
| Mensagem de sucesso | Card verde com nome do usuário após envio |
| Responsivo | Layout adaptado para 375px (mobile) |
| Acessibilidade | `aria-required`, `aria-invalid`, `aria-live`, `role="alert"` |

---

## 🧪 Conceitos Aplicados

- **HTML5 Semântico**: `novalidate`, `required`, `minlength`, `autocomplete`, `aria-*`
- **CSS Moderno**: Custom Properties (`--variavel`), Flexbox, `transition`, `@keyframes`, `@media`
- **JavaScript ES6+**: `const/let`, Arrow functions, `async/await`, Template literals, destructuring
- **Eventos DOM**: `blur`, `input`, `submit`, `click`
- **Condicionais e Regex**: Validação com expressões regulares

---

## 🚀 Como Executar

1. Clone o repositório:
   ```bash
   git clone https://github.com/SEU_USUARIO/cadastro-inteligente.git
   ```
2. Abra a pasta no VS Code
3. Clique em **Go Live** (extensão Live Server) ou abra `index.html` no navega

## 📌 Histórico de Commits

```
feat: estrutura HTML do formulário com 4 campos e acessibilidade
feat: estilos CSS com layout responsivo e classes .error/.success
feat: validação JavaScript em tempo real com funções específicas
feat: indicador de força da senha com barra animada (Exercício 5)
feat: simulação de envio com spinner e mensagem de sucesso (Exercício 6)
```

---

## 👩‍💻 Desenvolvido por

**[Evila da Silva Almeida]** — Turma ENGS241N01 | 5º Período | Fametro  
Professor: Jean Holguim
