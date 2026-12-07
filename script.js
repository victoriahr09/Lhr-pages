document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('leadForm');
  const nomeInput = document.getElementById('nome');
  const emailInput = document.getElementById('email');
  const telefoneInput = document.getElementById('telefone');

  const erroNome = document.getElementById('erro-nome');
  const erroEmail = document.getElementById('erro-email');
  const erroTelefone = document.getElementById('erro-telefone');

  const successBox = document.getElementById('successMessage');
  const leadNameDisplay = document.getElementById('leadNameDisplay');
  const resetFormBtn = document.getElementById('resetFormBtn');

  // Máscara pro telefone
  telefoneInput.addEventListener('input', (e) => {
    let valor = e.target.value.replace(/\D/g, '');
    if (valor.length > 11) valor = valor.slice(0, 11);
    if (valor.length > 6) {
      e.target.value = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
    } else if (valor.length > 2) {
      e.target.value = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
    } else if (valor.length > 0) {
      e.target.value = `(${valor}`;
    }
  });

  function validarNome() {
    if (nomeInput.value.trim().length < 3) {
      nomeInput.classList.add('invalid');
      erroNome.textContent = 'Informe seu nome completo.';
      return false;
    }
    nomeInput.classList.remove('invalid');
    erroNome.textContent = '';
    return true;
  }

  function validarEmail() {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regex.test(emailInput.value.trim())) {
      emailInput.classList.add('invalid');
      erroEmail.textContent = 'Digite um e-mail válido.';
      return false;
    }
    emailInput.classList.remove('invalid');
    erroEmail.textContent = '';
    return true;
  }

  function validarTelefone() {
    const digitos = telefoneInput.value.replace(/\D/g, '');
    if (digitos.length < 10) {
      telefoneInput.classList.add('invalid');
      erroTelefone.textContent = 'Informe um telefone com DDD.';
      return false;
    }
    telefoneInput.classList.remove('invalid');
    erroTelefone.textContent = '';
    return true;
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (validarNome() && validarEmail() && validarTelefone()) {
      leadNameDisplay.textContent = nomeInput.value.trim().split(' ')[0];
      form.classList.add('hidden');
      successBox.classList.remove('hidden');
    }
  });

  resetFormBtn.addEventListener('click', () => {
    form.reset();
    successBox.classList.add('hidden');
    form.classList.remove('hidden');
  });
});