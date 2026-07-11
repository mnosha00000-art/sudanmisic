const artists = [

{
id:1,
name:"محمد وردي",
type:"فنان سوداني",
songs:[
"الحنين",
"الليلة يا سمرا"
]
},


{
id:2,
name:"محمد الأمين",
type:"فنان سوداني",
songs:[
"زاد الشجون",
"المراكب"
]
},


{
id:3,
name:"عثمان حسين",
type:"فنان سوداني",
songs:[
"خالدين",
"أجمل أيام"
]
}

];



const searchInput = document.getElementById("searchInput");
const searchResults = document.getElementById("searchResults");



function renderResults(items){


searchResults.innerHTML="";



if(items.length === 0){

searchResults.innerHTML=`

<div class="song-card">

<div class="song-info">

<h3>
لا توجد نتائج
</h3>

<p>
جرب البحث بكلمة أخرى
</p>

</div>

</div>

`;

return;

}



items.forEach(artist=>{


const artistCard=document.createElement("div");

artistCard.className="artist-card";


artistCard.onclick=()=>{

location.href=`artist-details.html?id=${artist.id}`;

};



artistCard.innerHTML=`

<div class="artist-photo"></div>

<h3>
${artist.name}
</h3>

<p>
${artist.type}
</p>

`;



searchResults.appendChild(artistCard);



artist.songs.forEach(song=>{


const songCard=document.createElement("div");

songCard.className="song-card";


songCard.innerHTML=`

<div class="cover"></div>


<div class="song-info">

<h3>
${song}
</h3>

<p>
${artist.name}
</p>

</div>


<button>

<i class="fa-solid fa-play"></i>

</button>

`;



searchResults.appendChild(songCard);


});


});


}




searchInput.addEventListener("input",()=>{


const value=searchInput.value.trim();


if(!value){

renderResults([]);

return;

}



const results=artists.filter(artist=>{


const artistMatch =
artist.name.includes(value);



const songMatch =
artist.songs.some(song=>song.includes(value));



return artistMatch || songMatch;


});



renderResults(results);


});



renderResults([]);