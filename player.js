const player = document.getElementById("musicPlayer");

const title = document.querySelector(".player-text h4");

const artist = document.querySelector(".player-text p");

const playButton = document.querySelector(".main-play");


let audio = new Audio();



function openPlayer(song){


    if(!player) return;


    title.textContent = song.title;

    artist.textContent = song.artist;


    if(song.audio){

        audio.src = song.audio;

        audio.play();

    }


    player.classList.add("show");


    updateIcon();


}




function updateIcon(){


    if(!playButton) return;


    playButton.innerHTML = audio.paused

    ? '<i class="fa-solid fa-play"></i>'

    : '<i class="fa-solid fa-pause"></i>';

}




playButton?.addEventListener(
"click",
()=>{


    if(!audio.src) return;


    audio.paused

    ? audio.play()

    : audio.pause();


    updateIcon();


});



audio.addEventListener(
"play",
updateIcon
);


audio.addEventListener(
"pause",
updateIcon
);



window.openPlayer = openPlayer;