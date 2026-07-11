/* user/js/app.js */


document.addEventListener("DOMContentLoaded", () => {


    initSplash();


    initSongButtons();


});





function initSplash(){


    const splash =
    document.getElementById("splash");



    if(!splash){

        return;

    }



    const visited =
    sessionStorage.getItem("splashShown");



    if(visited){


        splash.remove();

        return;

    }



    sessionStorage.setItem(
        "splashShown",
        "true"
    );



    setTimeout(()=>{


        splash.classList.add("hide");



        setTimeout(()=>{


            splash.remove();



        },1000);



    },4000);



}








function initSongButtons(){


    const buttons =
    document.querySelectorAll(".play-song");



    buttons.forEach(button=>{


        button.addEventListener(
        "click",
        ()=>{


            const song = {


                title:"اسم الأغنية",

                artist:"اسم الفنان",

                audio:""

            };



            if(window.openPlayer){


                window.openPlayer(song);


            }



        });


    });



}