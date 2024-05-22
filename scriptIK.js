let isFirstCall = true
function Addsong(songimage, songname) {
    let html = `
    <div >

    <div class="thbnl"><img
            src=${songimage}
            alt="thumbnail">
        <div class="songname">${songname}</div>
        <div class="playbutton" >
            <div   class="Splay-button">
                <button type="button" id=${songname}  >
                  <img  src="play-button.png" alt="play">
                </button>
               </div>
        </div>
    </div>

</div>`
    // Get the container element
    const container = document.querySelector(".playlist");
    // Check if it's the first call
    if (isFirstCall) {
        container.innerHTML = html;  // Replace the existing content
        isFirstCall = false;  // Update the flag to false after the first call
    }
    else {
        container.innerHTML += html;  // Append the new card to existing content
    }

    }

Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvh0w1KZJQg5CaL1otYc4_Lqlb4Tgtcv8ZsFgHO7oH4g&s","Satisfya")
Addsong("https://images.genius.com/6be61953f194fd6fe271c981130f29be.1000x1000x1.jpg","Bewafa_Nikli_hai_tu")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcNb5V2pyFRIu0j1yUPUcYgx3SftJ9eRxS0NKSeDhKw&s","Amplifier")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKOTRYVktu3VWewQZFIYgCxAt4I0-pkO-INCmlhm6AiQ&s","Pata_Chalgea")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcNb5V2pyFRIu0j1yUPUcYgx3SftJ9eRxS0NKSeDhKw&s","Aaja_ve_Mahiya_ve")

    
// Add event listener to the button element
setTimeout(() => {
    
    const buttonElement1 = document.querySelector(`button[id="Satisfya"]`);
    buttonElement1.addEventListener("click", function () {
       
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvh0w1KZJQg5CaL1otYc4_Lqlb4Tgtcv8ZsFgHO7oH4g&s";
        document.querySelector('.pg2tittle h2').innerText = "Satisfya... ";
        document.querySelector('.pg2song audio').src = "Satisfya(PaglaSongs).mp3";
    });
    
    const buttonElement2 = document.querySelector(`button[id="Bewafa_Nikli_hai_tu"]`);
    buttonElement2.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://images.genius.com/6be61953f194fd6fe271c981130f29be.1000x1000x1.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Bewafa_Nikli_hai_tu...";
        document.querySelector('.pg2song audio').src = "Bewafa Nikli Hai Tu(PaglaSongs).mp3";
    });
    
    const buttonElement3 = document.querySelector(`button[id="Amplifier"]`);
    buttonElement3.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcNb5V2pyFRIu0j1yUPUcYgx3SftJ9eRxS0NKSeDhKw&s";
        document.querySelector('.pg2tittle h2').innerText = "Amplifier ...";
        document.querySelector('.pg2song audio').src = "Amplifier(PaglaSongs).mp3";
    });

    const buttonElement4 = document.querySelector(`button[id="Pata_Chalgea"]`);
    buttonElement4.addEventListener("click", function () {
           document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKOTRYVktu3VWewQZFIYgCxAt4I0-pkO-INCmlhm6AiQ&s";
        document.querySelector('.pg2tittle h2').innerText = "Pata_Chalgea...";
        document.querySelector('.pg2song audio').src = "128-Pata Chalgea - Unforgettable 128 Kbps.mp3";       
    });    
    const buttonElement5 = document.querySelector(`button[id="Aaja_ve_Mahiya_ve"]`);
    buttonElement5.addEventListener("click", function () {
           document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxcNb5V2pyFRIu0j1yUPUcYgx3SftJ9eRxS0NKSeDhKw&s";
        document.querySelector('.pg2tittle h2').innerText = "Aaja_ve_Mahiya_ve..";
        document.querySelector('.pg2song audio').src = "Aaja We Mahiya - Imran Khan.mp3";       
    });    
      
}, 0);
    document.querySelector('.pg2song audio').controls = true;
    // document.querySelector('.pg2song audio').autoplay = true;
