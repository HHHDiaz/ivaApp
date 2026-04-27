import header from "../components/header.js"
import footer from "../components/footer.js"
import { $, $All, $C, $MAIN, ele, inputBtn } from "../helpers/variables.js"

export default function init(data) {
    header(data.data)
    $MAIN.insertAdjacentElement('beforeend', ele('section', 'section', ''))
    $('.section').insertAdjacentElement('beforeend', ele('div', 'banner', ''))
    $('.banner').insertAdjacentElement('beforeend', ele('div', 'banner1', ''))
    $('.banner1').insertAdjacentElement('beforeend', ele('h2', 'bannerH3', '¡Hola!'))
    $('.banner1').insertAdjacentElement('beforeend', ele('h4', 'bannerH4', 'Soy Ivana Ustariz,'))
    $('.banner1').insertAdjacentElement('beforeend', ele('h4', 'bannerH4', 'Médico Especialista en Pediatría, medicina general y asesora de lactancia.'))
    $('.banner1').insertAdjacentElement('beforeend', inputBtn('schedule', 'Agendar cita', '/schedule'))
    $('.banner').insertAdjacentElement('beforeend', ele('div', 'banner2', ''))
    $('.banner2').insertAdjacentElement('beforeend', ele('div', 'triangulo-redondeado', ''))
    $('.banner2').insertAdjacentElement('beforeend', ele('div', 'svgContainer', ''))
    $('.svgContainer').innerHTML = '<img src="./static/assets/img/pediatra.svg" alt="Mi SVG">'
    if(data.data.patient.length > 0){  } else {slider()}
    footer()
}

function slider() {
    $MAIN.insertAdjacentElement('beforeend', ele('div', 'slider', ''))
    $('.slider').innerHTML = `
    <div class="slider-container">
    <div class="slider-track">
        <div class="slide sl1"><a href="/schedule"><p class="sl1p1">Consulta pediátrica</p><img src="./static/assets/img/1.svg"><p class="sl1p2">Agenda una consulta.</p></a></div>
        <div class="slide sl2"><a href="/schedule"><p class="sl2p1">Consulta general</p><img src="./static/assets/img/2.svg"><p class="sl2p2">Agenda una consulta.</p></a></div>
        <div class="slide sl3"><a href="/enrollment"><p class="sl3p1">Solicita tu matrícula</p><img src="./static/assets/img/3.svg"><p class="sl3p2">Aqui -></p></a></div>
    </div>
    </div>

    <div class="slider-controls">
    <button class="prev">←</button>
    <button class="next">→</button>
    </div>

    <div class="pagination"></div>
    `
{/* <div class="slide sl1">1</div>
        <div class="slide sl2">2</div>
        <div class="slide sl3">3</div> */}
  const track = $('.slider-track');
  const slides = $All('.slide');
  const prevBtn = $('.prev');
  const nextBtn = $('.next');
  const pagination = $('.pagination');

  let index = 1;
  let isDragging = false;
  let startPos = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID;
  let autoplayInterval;
  let slideWidth = slides[0].offsetWidth;

  // Clonar primer y último slide para efecto infinito
  const firstClone = slides[0].cloneNode(true);
  const lastClone = slides[slides.length - 1].cloneNode(true);
  track.appendChild(firstClone);
  track.insertBefore(lastClone, slides[0]);

  const allSlides = $All('.slide');
  updatePosition();

  // Crear indicadores
  const realSlidesCount = slides.length;
  for (let i = 0; i < realSlidesCount; i++) {
    const dot = $C('span');
    dot.classList.add('dot');
    if (i === 0) dot.classList.add('active');
    dot.dataset.index = i + 1; // correlaciona con índice del slider
    pagination.appendChild(dot);

    dot.addEventListener('click', () => {
      stopAutoplay();
      moveToIndex(parseInt(dot.dataset.index));
    });
  }

  function updatePagination() {
    const dots = $All('.pagination .dot');
    dots.forEach(dot => dot.classList.remove('active'));

    let pageIndex = index - 1;
    if (index === 0) pageIndex = realSlidesCount - 1;
    if (index === allSlides.length - 1) pageIndex = 0;

    dots[pageIndex]?.classList.add('active');
  }

  // Responsivo
  window.addEventListener('resize', () => {
    slideWidth = slides[0].offsetWidth;
    updatePosition();
  });

  function updatePosition() {
    track.style.transition = 'none';
    track.style.transform = `translateX(-${slideWidth * index}px)`;
    prevTranslate = -slideWidth * index;
    currentTranslate = prevTranslate;
  }

  function moveToIndex(i) {
    index = i;
    track.style.transition = 'transform 0.4s ease-in-out';
    track.style.transform = `translateX(-${slideWidth * index}px)`;
    prevTranslate = -slideWidth * index;
    currentTranslate = prevTranslate;
    setTimeout(checkInfiniteLoop, 400);
    updatePagination();
  }

  function checkInfiniteLoop() {
    if (allSlides[index].textContent === firstClone.textContent) {
      index = 1;
      updatePosition();
    }
    if (allSlides[index].textContent === lastClone.textContent) {
      index = allSlides.length - 2;
      updatePosition();
    }
    updatePagination();
  }

  const userAgent = navigator.userAgent || navigator.vendor || window.opera;

  // Detectar dispositivos móviles
  if (/android/i.test(userAgent) || /iPad|iPhone|iPod/.test(userAgent) && !window.MSStream) {
    nextBtn.remove()
    prevBtn.remove()
  }

  // Detectar dispositivos de escritorio (PC)
  if (/windows|macintosh|linux/i.test(userAgent) && !/mobile|tablet/i.test(userAgent)) {
        
        nextBtn.addEventListener('click', () => {
          if (index >= allSlides.length - 1) return;
          stopAutoplay();
          moveToIndex(index + 1);
        });
      
        prevBtn.addEventListener('click', () => {
          if (index <= 0) return;
          stopAutoplay();
          moveToIndex(index - 1);
        });
  }


  // Touch Events (móvil)
  track.addEventListener('touchstart', touchStart);
  track.addEventListener('touchend', touchEnd);
  track.addEventListener('touchmove', touchMove);

  function touchStart(e) {
    isDragging = true;
    startPos = e.touches[0].clientX;
    animationID = requestAnimationFrame(animation);
    track.style.transition = 'none';
    stopAutoplay();
  }

  function touchMove(e) {
    if (!isDragging) return;
    const currentPosition = e.touches[0].clientX;
    currentTranslate = prevTranslate + currentPosition - startPos;
  }

  function touchEnd() {
    cancelAnimationFrame(animationID);
    isDragging = false;

    const movedBy = currentTranslate - prevTranslate;

    if (movedBy < -50 && index < allSlides.length - 1) {
      moveToIndex(index + 1);
    } else if (movedBy > 50 && index > 0) {
      moveToIndex(index - 1);
    } else {
      moveToIndex(index);
    }
  }

  function animation() {
    setSliderPosition();
    if (isDragging) requestAnimationFrame(animation);
  }

  function setSliderPosition() {
    track.style.transform = `translateX(${currentTranslate}px)`;
  }

  // Autoplay
  function startAutoplay() {
    autoplayInterval = setInterval(() => {
      moveToIndex(index + 1);
    }, 4000); // cada 4 segundos
  }

  function stopAutoplay() {
    clearInterval(autoplayInterval);
  }

  // Iniciar autoplay al cargar
  startAutoplay();

}