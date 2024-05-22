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


Addsong("https://upload.wikimedia.org/wikipedia/en/a/af/Alan_Walker_-_On_My_Way.png", "On_My_Way...")
Addsong("https://upload.wikimedia.org/wikipedia/en/d/da/Alan_Walker_-_Faded.png", "Faded")
Addsong("https://i.scdn.co/image/ab67616d0000b273e01e9da93772e7cb0ed657ce", "Darkside")
Addsong("https://i.scdn.co/image/ab67616d0000b273eaee7835ad1cd0c435edd7cf", "Ignite")
    
// Add event listener to the button element
setTimeout(() => {
    
    const buttonElement1 = document.querySelector(`button[id="On_My_Way..."]`);
    buttonElement1.addEventListener("click", function () {
       
        document.querySelector('.pg2image img').src = "https://upload.wikimedia.org/wikipedia/en/a/af/Alan_Walker_-_On_My_Way.png";
        document.querySelector('.pg2tittle h2').innerText = "On_My_Way .. . ";
        document.querySelector('.pg2song audio').src = "On My Way (Remix) - Sabrina Carpenter n Farruko(PaglaSongs).mp3";
    });
    
    const buttonElement2 = document.querySelector(`button[id="Faded"]`);
    buttonElement2.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://upload.wikimedia.org/wikipedia/en/d/da/Alan_Walker_-_Faded.png";
        document.querySelector('.pg2tittle h2').innerText = "Faded - Allan Walker...";
        document.querySelector('.pg2song audio').src = "FadedAW.mp3";
    });
    
    const buttonElement3 = document.querySelector(`button[id="Darkside"]`);
    buttonElement3.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i.scdn.co/image/ab67616d0000b273e01e9da93772e7cb0ed657ce";
        document.querySelector('.pg2tittle h2').innerText = "Darkside - Allan Walker ...";
        document.querySelector('.pg2song audio').src = "Darkside(PaglaSongs).mp3";
    });

    const buttonElement4 = document.querySelector(`button[id="Ignite"]`);
    buttonElement4.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i.scdn.co/image/ab67616d0000b273eaee7835ad1cd0c435edd7cf";
        document.querySelector('.pg2tittle h2').innerText = "Ignite---Alan-Walker...";
        document.querySelector('.pg2song audio').src = "Ignite---Alan-Walker(PagalNew.Com.Se).mp3";       
    });    
}, 0);
    document.querySelector('.pg2song audio').controls = true;
    // document.querySelector('.pg2song audio').autoplay = true;
