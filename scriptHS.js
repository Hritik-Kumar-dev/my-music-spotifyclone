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


    Addsong("https://lastfm.freetls.fastly.net/i/u/300x300/dc9f2dcc921106355c4d9b02e72b3866.jpg","Blue-Eyes")
    Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWPi2l2a5YLFEIJkm3SiB-Z9dCKtqrg7orCcVqzXeziw&s","Dheere_Dheere_se_meri_Zindagi")
    Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWT9xCGK4TQSh_5a9JeU2KIWftrDr2pilcoYLRERg9rQ&s","Brown_RangDE")
    Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3S4QQFmUvaYwn5zaseHfUFcU7vaFznCUPT1P-m-DiAg&s","One_bottle_Down")
    Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdCqZ8-twbt57eCxTtH6cem9E6lszH4sQeRSea9mm36w&s","Chaar_Botal_Vodka")
    Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3GUq1DJQh8Tzns96SobZDNBOZx9o9SiHskIRCX-ovmQ&s","Kalaastar")
    Addsong("https://i1.sndcdn.com/artworks-000105585636-zybqal-t500x500.jpg","Love_dose")
    Addsong("https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/21/31/de2131bb-3240-cecd-f4a3-bdf418f2cc71/artwork.jpg/800x800cc.jpg","Vigdiyan_heeran")
    
    
// Add event listener to the button element
setTimeout(() => {
    
    const buttonElement1 = document.querySelector(`button[id="Blue-Eyes"]`);
    buttonElement1.addEventListener("click", function () {
       
        document.querySelector('.pg2image img').src ="https://lastfm.freetls.fastly.net/i/u/300x300/dc9f2dcc921106355c4d9b02e72b3866.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Blue-Eyes... ";
        document.querySelector('.pg2song audio').src = "Blue Eyes(PaglaSongs).mp3";
    });
    
    const buttonElement2 = document.querySelector(`button[id="Dheere_Dheere_se_meri_Zindagi"]`);
    buttonElement2.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWPi2l2a5YLFEIJkm3SiB-Z9dCKtqrg7orCcVqzXeziw&s";
        document.querySelector('.pg2tittle h2').innerText = "Dheere_Dheere_se_meri_Zindagi...";
        document.querySelector('.pg2song audio').src = "dheeredheere.mp3";
    });
    
    const buttonElement3 = document.querySelector(`button[id="Brown_RangDE"]`);
    buttonElement3.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWT9xCGK4TQSh_5a9JeU2KIWftrDr2pilcoYLRERg9rQ&";
        document.querySelector('.pg2tittle h2').innerText = "Brown_RangDE ...";
        document.querySelector('.pg2song audio').src = "Kudiye Ni Tere(PaglaSongs).mp3";
    });

    const buttonElement4 = document.querySelector(`button[id="One_bottle_Down"]`);
    buttonElement4.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3S4QQFmUvaYwn5zaseHfUFcU7vaFznCUPT1P-m-DiAg&s";
        document.querySelector('.pg2tittle h2').innerText = "One_bottle_Down...";
        document.querySelector('.pg2song audio').src = "One Bottle Down(PaglaSongs).mp3";       
    });    
    const buttonElement5 = document.querySelector(`button[id="Chaar_Botal_Vodka"]`);
    buttonElement5.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdCqZ8-twbt57eCxTtH6cem9E6lszH4sQeRSea9mm36w&s";
        document.querySelector('.pg2tittle h2').innerText = "Chaar_Botal_Vodka...";
        document.querySelector('.pg2song audio').src = "Chaar_Botal_Vodka_1.mp3";       
    });    
    const buttonElement6 = document.querySelector(`button[id="Kalaastar"]`);
    buttonElement6.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3GUq1DJQh8Tzns96SobZDNBOZx9o9SiHskIRCX-ovmQ&s";
        document.querySelector('.pg2tittle h2').innerText = "Kalaastar..";
        document.querySelector('.pg2song audio').src = "Kalaastar---Honey-Singh(PagalWorld).mp3";       
    });    
    const buttonElement7 = document.querySelector(`button[id="Love_dose"]`);
    buttonElement7.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://i1.sndcdn.com/artworks-000105585636-zybqal-t500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Love_Dose..";
        document.querySelector('.pg2song audio').src = "Love Dose(PaglaSongs).mp3";       
    });    
    const buttonElement8 = document.querySelector(`button[id="Vigdiyan_heeran"]`);
    buttonElement8.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/de/21/31/de2131bb-3240-cecd-f4a3-bdf418f2cc71/artwork.jpg/800x800cc.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Vigdiyan_heeran..";
        document.querySelector('.pg2song audio').src = "Vigdiyan Heeran (Lyrics) - Yo Yo Honey Singh New Punjabi Song [TubeRipper.com].mp3";       
    });    
}, 0);
    document.querySelector('.pg2song audio').controls = true;
    // document.querySelector('.pg2song audio').autoplay = true;
