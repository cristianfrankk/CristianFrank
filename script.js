// Toggle Redes Sociais (esconder/mostrar + scroll + muda texto do botão)
const btnRedes = document.getElementById('btn-redes');
const socialCard = document.querySelector('#social-card');

if (btnRedes && socialCard) {
  btnRedes.addEventListener('click', () => {
    socialCard.classList.toggle('active');
    
    if (socialCard.classList.contains('active')) {
      socialCard.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      btnRedes.innerHTML = '<i class="fas fa-times"></i> Fechar redes';
    } else {
      btnRedes.innerHTML = '<i class="fas fa-share-alt"></i> Redes Sociais';
    }
  });
}

// Toggle Contato (já existia, mantemos igual)
const btnContato = document.getElementById('btn-contato');
const contactCard = document.querySelector('#meu-contato');

if (btnContato && contactCard) {
  btnContato.addEventListener('click', () => {
    contactCard.classList.toggle('visible');
    
    if (contactCard.classList.contains('visible')) {
      contactCard.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
      btnContato.innerHTML = '<i class="fas fa-times"></i> Fechar contato';
    } else {
      btnContato.innerHTML = '<i class="fas fa-envelope"></i> Entrar em contato';
    }
  });
}
// Toggle Links Extras
const btnExtras = document.querySelector('.btn-secondary');
const cardExtras = document.getElementById('card-extras');

if (btnExtras && cardExtras) {
  btnExtras.addEventListener('click', () => {
    cardExtras.classList.toggle('visible');

    if (cardExtras.classList.contains('visible')) {
      cardExtras.scrollIntoView({ behavior: 'smooth', block: 'center' });
      btnExtras.innerHTML = '<i class="fas fa-times"></i> Fechar extras';
    } else {
      btnExtras.innerHTML = '<i class="fas fa-link"></i> Links Extras';
    }
  });
}