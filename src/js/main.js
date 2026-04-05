/**
 * main.js - Script principal do projeto
 * Será compilado e minificado pelo Gulp (gulp-uglify)
 */

'use strict';

// ─── Utilitários gerais ───────────────────────────────────────────────────────
var Utils = (function () {

  function seletor(elemento) {
    return document.querySelector(elemento);
  }

  function seletorTodos(elemento) {
    return document.querySelectorAll(elemento);
  }

  function adicionarEvento(elemento, evento, callback) {
    if (elemento) {
      elemento.addEventListener(evento, callback);
    }
  }

  function addClass(elemento, classe) {
    if (elemento) elemento.classList.add(classe);
  }

  function removeClass(elemento, classe) {
    if (elemento) elemento.classList.remove(classe);
  }

  function toggleClass(elemento, classe) {
    if (elemento) elemento.classList.toggle(classe);
  }

  return {
    seletor:       seletor,
    seletorTodos:  seletorTodos,
    adicionarEvento: adicionarEvento,
    addClass:      addClass,
    removeClass:   removeClass,
    toggleClass:   toggleClass
  };
})();

// ─── Menu mobile (hamburguer) ─────────────────────────────────────────────────
var Menu = (function () {
  var btnMenu = Utils.seletor('.header__menu-btn');
  var navMenu = Utils.seletor('.header__nav');

  function init() {
    Utils.adicionarEvento(btnMenu, 'click', function () {
      Utils.toggleClass(navMenu, 'header__nav--aberto');
      Utils.toggleClass(btnMenu, 'header__menu-btn--ativo');
    });
  }

  return { init: init };
})();

// ─── Cards com animação ao entrar na tela ────────────────────────────────────
var AnimacaoCards = (function () {
  var cards = Utils.seletorTodos('.card');

  function verificarVisibilidade() {
    var alturaJanela = window.innerHeight;

    cards.forEach(function (card) {
      var posicao = card.getBoundingClientRect().top;

      if (posicao < alturaJanela - 80) {
        Utils.addClass(card, 'card--visivel');
      }
    });
  }

  function init() {
    window.addEventListener('scroll', verificarVisibilidade);
    verificarVisibilidade(); // checar na carga inicial
  }

  return { init: init };
})();

// ─── Formulário de contato com validação ─────────────────────────────────────
var Formulario = (function () {
  var form     = Utils.seletor('#form-contato');
  var campos   = ['nome', 'email', 'mensagem'];

  function validarEmail(email) {
    var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  function mostrarErro(campo, mensagem) {
    var erro = Utils.seletor('#erro-' + campo);
    if (erro) {
      erro.textContent = mensagem;
      Utils.addClass(Utils.seletor('#' + campo), 'campo--erro');
    }
  }

  function limparErros() {
    campos.forEach(function (campo) {
      var erro = Utils.seletor('#erro-' + campo);
      if (erro) erro.textContent = '';
      Utils.removeClass(Utils.seletor('#' + campo), 'campo--erro');
    });
  }

  function validar() {
    var valido = true;
    limparErros();

    var nome     = Utils.seletor('#nome');
    var email    = Utils.seletor('#email');
    var mensagem = Utils.seletor('#mensagem');

    if (nome && nome.value.trim().length < 3) {
      mostrarErro('nome', 'Nome deve ter pelo menos 3 caracteres.');
      valido = false;
    }

    if (email && !validarEmail(email.value.trim())) {
      mostrarErro('email', 'Informe um e-mail válido.');
      valido = false;
    }

    if (mensagem && mensagem.value.trim().length < 10) {
      mostrarErro('mensagem', 'Mensagem muito curta (mínimo 10 caracteres).');
      valido = false;
    }

    return valido;
  }

  function init() {
    Utils.adicionarEvento(form, 'submit', function (evento) {
      evento.preventDefault();
      if (validar()) {
        console.log('Formulário enviado com sucesso!');
        form.reset();
      }
    });
  }

  return { init: init };
})();

// ─── Inicializar tudo quando o DOM estiver pronto ────────────────────────────
document.addEventListener('DOMContentLoaded', function () {
  Menu.init();
  AnimacaoCards.init();

  if (Utils.seletor('#form-contato')) {
    Formulario.init();
  }

  console.log('Projeto inicializado com sucesso! 🚀');
});
