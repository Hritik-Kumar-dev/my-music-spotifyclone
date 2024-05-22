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

Addsong("https://i1.sndcdn.com/artworks-AbTIetbcSu4C-0-t500x500.jpg","You_And_Me")
Addsong("https://i1.sndcdn.com/artworks-AbTIetbcSu4C-0-t500x500.jpg","King_Shit")
Addsong("https://i1.sndcdn.com/artworks-g6GTzDoZ4klGsqYi-cvxNfw-t500x500.jpg","One_love")
Addsong("https://i1.sndcdn.com/artworks-fgQCI3pFN0to-0-t500x500.jpg","Cheques")
Addsong("https://i1.sndcdn.com/artworks-YtgrWrzkms1KXZ1h-ez3TiQ-t500x500.jpg","Still_Rollin")
Addsong("https://i1.sndcdn.com/artworks-vG4QeSbetyhNBE58-tTW8zw-t500x500.jpg","No_love")

    
// Add event listener to the button element
setTimeout(() => {
    
    const buttonElement1 = document.querySelector(`button[id="You_And_Me"]`);
    buttonElement1.addEventListener("click", function () {
       
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-AbTIetbcSu4C-0-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "You_And_Me... ";
        document.querySelector('.pg2song audio').src = "You and Me(PagalWorld.com.sb).mp3";
    });
    
    const buttonElement2 = document.querySelector(`button[id="King_Shit"]`);
    buttonElement2.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-AbTIetbcSu4C-0-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "King_Shit...";
        document.querySelector('.pg2song audio').src = "King Shit(PagalWorld.com.sb).mp3";
    });
    
    const buttonElement3 = document.querySelector(`button[id="One_love"]`);
    buttonElement3.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-g6GTzDoZ4klGsqYi-cvxNfw-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "One_Love..";
        document.querySelector('.pg2song audio').src = "One Love(PagalWorld.com.sb).mp3";
    });

    const buttonElement4 = document.querySelector(`button[id="Cheques"]`);
    buttonElement4.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-fgQCI3pFN0to-0-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Cheques...";
        document.querySelector('.pg2song audio').src = "Cheques(PagalWorld.com.sb).mp3";       
    });    
    const buttonElement5 = document.querySelector(`button[id="Still_Rollin"]`);
    buttonElement5.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-YtgrWrzkms1KXZ1h-ez3TiQ-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Still_Rollin...";
        document.querySelector('.pg2song audio').src = "Still Rollin(PagalWorld.com.sb).mp3";       
    });    
    const buttonElement6 = document.querySelector(`button[id="No_love"]`);
    buttonElement6.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-vG4QeSbetyhNBE58-tTW8zw-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "No_love...";
        document.querySelector('.pg2song audio').src = "Shubh - No Love(PagalWorld.com.sb).mp3";       
    });    
}, 0);
    document.querySelector('.pg2song audio').controls = true;
    // document.querySelector('.pg2song audio').autoplay = true;
