const envelope = document.getElementById("envelope");
const timeline = document.getElementById("timeline");

envelope.addEventListener("click", () => {

    document.getElementById("inicio").style.display = "none";

    timeline.classList.remove("oculto");

    setTimeout(() => {
        mostrarTimeline();
    }, 100);

});

const inicioNamoro = new Date("2025-01-22");

const hoje = new Date();

const diferenca =
Math.floor(
(hoje - inicioNamoro)
/
(1000*60*60*24)
);

document.getElementById("dias").innerText =
diferenca + " dias ❤️";

function criarCoracao(){

    const coracao =
    document.createElement("div");

    coracao.innerHTML = "❤️";

    coracao.style.position = "fixed";
    coracao.style.left =
        Math.random()*100 + "vw";

    coracao.style.top = "100vh";

    coracao.style.fontSize =
        (Math.random()*20 + 15) + "px";

    coracao.style.pointerEvents = "none";

    coracao.style.zIndex = "999";

    document.body.appendChild(coracao);

    let pos = 100;

    const animacao = setInterval(()=>{

        pos -= 1;

        coracao.style.top =
            pos + "vh";

        if(pos < -10){

            clearInterval(animacao);

            coracao.remove();
        }

    },50);

}

setInterval(criarCoracao,800);

const musica =
document.getElementById("musica");

const playMusic =
document.getElementById("playMusic");

playMusic.addEventListener("click",()=>{

    musica.play();

});

const timelineItems =
document.querySelectorAll(".timeline-item");

function mostrarTimeline(){

    timelineItems.forEach(item => {

        const topo =
        item.getBoundingClientRect().top;

        const alturaTela =
        window.innerHeight;

        if(topo < alturaTela - 100){

            item.classList.add("show");

        }

    });

}

window.addEventListener(
"scroll",
mostrarTimeline
);

window.addEventListener("load", ()=>{

    setTimeout(()=>{

        document
        .getElementById("loading-screen")
        .style.opacity = "0";

        setTimeout(()=>{

            document
            .getElementById("loading-screen")
            .style.display = "none";

        },1000);

    },2500);

});

const reveals =
document.querySelectorAll(".reveal");

function revelarElementos(){

    reveals.forEach(item => {

        const topo =
        item.getBoundingClientRect().top;

        const alturaTela =
        window.innerHeight;

        if(topo < alturaTela - 100){

            item.classList.add("show");

        }

    });

}

window.addEventListener(
"scroll",
revelarElementos
);

revelarElementos();

const slides =
document.querySelectorAll(".slide");

const nextBtn =
document.querySelector(".btn-next");

const prevBtn =
document.querySelector(".btn-prev");

let currentSlide = 0;

function mostrarSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index]
    .classList.add("active");
}

nextBtn.addEventListener("click", ()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;
    }

    mostrarSlide(currentSlide);

});

prevBtn.addEventListener("click", ()=>{

    currentSlide--;

    if(currentSlide < 0){

        currentSlide =
        slides.length - 1;
    }

    mostrarSlide(currentSlide);

});

setInterval(()=>{

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;
    }

    mostrarSlide(currentSlide);

},4000);