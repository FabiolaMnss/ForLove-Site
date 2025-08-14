const slides = document.querySelectorAll('.slide');
let currentIndex = 0;

function showNextSlide() {
  slides[currentIndex].classList.remove('active');
  currentIndex = (currentIndex + 1) % slides.length;
  slides[currentIndex].classList.add('active');
}

function toggleCalendario() {
  const calendario = document.getElementById('calendario');
  calendario.classList.toggle('escondido');

  if (!calendario.classList.contains('escondido')) {
    calendario.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  }
}

function mostrarMensagem(texto) {
  let mensagem = document.querySelector('.mensagem-dia');

  if (!mensagem) {
    mensagem = document.createElement('div');
    mensagem.classList.add('mensagem-dia');
    document.body.appendChild(mensagem);

    const fecharBtn = document.createElement('button');
    fecharBtn.innerText = 'Fechar';
    fecharBtn.addEventListener('click', () => {
      mensagem.classList.remove('ativa');
    });
    mensagem.appendChild(fecharBtn);
  }

  let pTag = mensagem.querySelector('p');
  if (!pTag) {
    pTag = document.createElement('p');
    mensagem.prepend(pTag);
  }
  pTag.innerHTML = texto;

  mensagem.classList.add('ativa');
}

document.addEventListener('DOMContentLoaded', () => {
  const botao15 = document.getElementById('dia15');
  if (botao15) {
    botao15.addEventListener('click', () => {
      mostrarMensagem(" 15 de Novembro 💖 <br> Desde então sou mais feliz por ter você comigo ");
    });
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const envelopeWrapper = document.querySelector('.envelope-wrapper');

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', () => {
      envelopeWrapper.classList.toggle('open');
    });
  }
});

setInterval(showNextSlide, 4000);

document.addEventListener('DOMContentLoaded', () => {
  const envelopeWrapper = document.querySelector('.envelope-wrapper');
  const letter = document.querySelector('.letter');

  if (envelopeWrapper && letter) {
    let isOpen = false;
    let isAnimating = false;

    envelopeWrapper.addEventListener('click', () => {
      if (isAnimating) return;

      isAnimating = true;

      if (!isOpen) {
        envelopeWrapper.classList.add('open');
        isOpen = true;
      } else {
        envelopeWrapper.classList.remove('open');
        isOpen = false;
      }

      setTimeout(() => {
        isAnimating = false;
      }, 600);
    });
  }
});
document.querySelector('.envelope-wrapper').addEventListener('click', () => {
  const heart = document.querySelector('.heart-floating');

  heart.style.animation = 'none';
  heart.offsetHeight;

  heart.style.animation = 'flutuar 1.5s ease-out forwards';
});