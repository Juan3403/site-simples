'use strict';

const switcher = document.querySelector('.btn');

switcher.addEventListener('click', function() {
    
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');

    if (document.body.classList.contains('dark-theme')) {
        this.textContent = "Claro";   // mostra o tema que VAI entrar
    } else {
        this.textContent = "Escuro";
    }

    console.log('Tema atual:', document.body.className);
});
