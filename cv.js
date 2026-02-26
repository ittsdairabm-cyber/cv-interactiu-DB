// =======================
// ACORDEÓN (solo abre la que clicas)
// =======================
function setupAccordionToggle(selector){

  const boxes = document.querySelectorAll(`${selector} .box`);

  boxes.forEach(box=>{

    const btn = box.querySelector(".acc-btn");

    btn.addEventListener("click", ()=>{

      const isOpen = box.classList.contains("open");

      boxes.forEach(b=> b.classList.remove("open"));

      if(!isOpen){
        box.classList.add("open");
      }

    });

  });

}

setupAccordionToggle('[data-accordion="edu"]');
setupAccordionToggle('[data-accordion="exp"]');



// =======================
// CARRUSEL INFINITO REAL RESPONSIVE
// =======================

const track = document.getElementById("tapeTrack");
const tape = document.getElementById("tape");

// guardar contenido original
const originalContent = track.innerHTML;

// duplicar para loop infinito
track.innerHTML += originalContent;

let x = 0;
let speed = 0.4;
let isManual = false;

// obtener ancho real de una vuelta
function getLoopWidth(){
  return track.scrollWidth / 2;
}

function animate(){

  if(!isManual){
    x -= speed;
  }

  const loopWidth = getLoopWidth();

  // loop infinito sin retroceder
  if(Math.abs(x) >= loopWidth){
    x += loopWidth;
  }

  track.style.transform = `translateX(${x}px)`;


  // destacar imagen central
  const tapeRect = tape.getBoundingClientRect();
  const centerX = tapeRect.left + tapeRect.width / 2;

  document.querySelectorAll(".tape__img").forEach(img=>{

    const rect = img.getBoundingClientRect();
    const imgCenter = rect.left + rect.width / 2;

    img.classList.toggle(
      "is-center",
      Math.abs(centerX - imgCenter) < rect.width / 2
    );

  });

  requestAnimationFrame(animate);

}

animate();


// =======================
// FLECHAS FUNCIONALES SIN ROMPER LOOP
// =======================

function jump(){

  const img = track.querySelector(".tape__img");

  if(!img) return;

  const step = img.offsetWidth + 14;

  isManual = true;

  track.style.transition = "transform 0.5s ease";

  x -= step;

  track.style.transform = `translateX(${x}px)`;

  setTimeout(()=>{
    track.style.transition = "none";
    isManual = false;
  },500);

}

function jumpBack(){

  const img = track.querySelector(".tape__img");

  if(!img) return;

  const step = img.offsetWidth + 14;

  isManual = true;

  track.style.transition = "transform 0.5s ease";

  x += step;

  track.style.transform = `translateX(${x}px)`;

  setTimeout(()=>{
    track.style.transition = "none";
    isManual = false;
  },500);

}

document.getElementById("tapeNext").addEventListener("click", jump);
document.getElementById("tapePrev").addEventListener("click", jumpBack);



// =======================
// DARK MODE CON TEXTO CORRECTO
// =======================

const modeBtn = document.getElementById("modeBtn");

modeBtn.addEventListener("click", () => {

  document.body.classList.toggle("theme-dark");

  if(document.body.classList.contains("theme-dark")){
    modeBtn.textContent = "Light";
  }else{
    modeBtn.textContent = "Dark";
  }

});



// =======================
// MENU ACTIVO
// =======================

const container = document.querySelector(".pages");
const sections = document.querySelectorAll(".page");
const menuItems = document.querySelectorAll(".menu__item");

container.addEventListener("scroll", ()=>{

  let active = "";

  sections.forEach(sec=>{
    if(container.scrollTop >= sec.offsetTop - 200){
      active = sec.id;
    }
  });

  menuItems.forEach(item=>{
    item.classList.toggle(
      "is-active",
      item.getAttribute("href") === "#" + active
    );
  });

});



// =======================
// ANIMACIÓN SECCIONES
// =======================

const obs = new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add("visible");
    }
  });
},{threshold:0.2});

sections.forEach(section=>obs.observe(section));