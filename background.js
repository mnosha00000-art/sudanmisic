/* user/js/background.js */


document.addEventListener("DOMContentLoaded", () => {


    const background =
    document.querySelector(".background");



    if(!background){

        return;

    }




    document.addEventListener(
    "mousemove",
    (event)=>{


        const x =
        (event.clientX / window.innerWidth - .5) * 20;


        const y =
        (event.clientY / window.innerHeight - .5) * 20;



        background.style.transform =
        `translate(${x}px, ${y}px)`;


    });






    createSoundParticles(background);


});









function createSoundParticles(container){



    for(let i = 0; i < 18; i++){



        const particle =
        document.createElement("span");



        particle.className =
        "sound-particle";



        particle.style.left =
        Math.random()*100 + "%";



        particle.style.top =
        Math.random()*100 + "%";



        particle.style.animationDelay =
        Math.random()*8 + "s";



        container.appendChild(particle);



    }



}