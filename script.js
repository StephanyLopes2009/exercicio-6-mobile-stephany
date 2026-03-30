const campos = {
    email: document.getElementById('email'),
    senha: document.getElementById('senha'),
    confirma: document.getElementById('confirmar-senha')
};

// Validação de Email
campos.email.addEventListener('input', () => {
    const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    toggleStatus(campos.email, reg.test(campos.email.value));
});

// Validação de Senha (min 6)
campos.senha.addEventListener('input', () => {
    toggleStatus(campos.senha, campos.senha.value.length >= 6);
    validarMatch(); // Revalida a confirmação se a senha principal mudar
});

// Validação de Match
campos.confirma.addEventListener('input', validarMatch);

function validarMatch() {
    const match = campos.confirma.value === campos.senha.value && campos.senha.value !== "";
    toggleStatus(campos.confirma, match);
}

function toggleStatus(elemento, isValid) {
    if (isValid) {
        elemento.classList.add('valid');
        elemento.classList.remove('invalid');
    } else {
        elemento.classList.add('invalid');
        elemento.classList.remove('valid');
    }
}
