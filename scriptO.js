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

Addsong("https://i.scdn.co/image/ab67616d0000b273168257ab5f4cf1ec420bea3a","Patola")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOp2j8Qrf4cQaztK3mOqvKYOnK58ZRYfHiGIE4KQu5Ow&s","Akhiya_gulaab")
Addsong("https://img4.yna.co.kr/etc/inner/EN/2021/03/04/AEN20210304009551315_02_i_P4.jpg","Darling_can_I_be_your_favourite")
Addsong("https://c.saavncdn.com/135/Aam-Jahe-Munde-Punjabi-2020-20240424043015-500x500.jpg","Aam_jeh_Munde")
Addsong("https://upload.wikimedia.org/wikipedia/en/e/ef/Future_%E2%80%93_Mask_Off.jpg","Future_mask-off_instrumental")
Addsong("https://c.saavncdn.com/781/Unstoppable-English-2017-20180918202942-500x500.jpg","Unstoppable")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVB1B7aCgFBa1gmxhXwOX9zrf7tCJyvFg2FnMPtuXKCw&s","wu-shan-clanxRide-it")
Addsong("laml.jpg","Lamba_haini_Madam")
Addsong("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzvlEB5_x3hZvva8HZec46mjEaHWpEbF0zslrYIeDMgg&s","God_damn")
    
// Add event listener to the button element
setTimeout(() => {
    
    const buttonElement1 = document.querySelector(`button[id="Patola"]`);
    buttonElement1.addEventListener("click", function () {
       
        document.querySelector('.pg2image img').src = "https://i.scdn.co/image/ab67616d0000b273168257ab5f4cf1ec420bea3a";
        document.querySelector('.pg2tittle h2').innerText = "Patola... ";
        document.querySelector('.pg2song audio').src = "Patola Video Song Blackmail Irrfan Khan Kirti Kulhari Guru Randhawa [TubeRipper.com].mp3";
    });
    
    const buttonElement2 = document.querySelector(`button[id="Akhiya_gulaab"]`);
    buttonElement2.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOp2j8Qrf4cQaztK3mOqvKYOnK58ZRYfHiGIE4KQu5Ow&s";
        document.querySelector('.pg2tittle h2').innerText = "Akhiya_gulaab...";
        document.querySelector('.pg2song audio').src = "Akhiyaan Gulaab (Song) Shahid Kapoor Kriti Sanon Mitraz Teri Baaton Mein Aisa Uljha Jiya [TubeRipper.com].mp3";
    });
    
    const buttonElement3 = document.querySelector(`button[id="Darling_can_I_be_your_favourite"]`);
    buttonElement3.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://img4.yna.co.kr/etc/inner/EN/2021/03/04/AEN20210304009551315_02_i_P4.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Darling_can_I_be_your_favourite..";
        document.querySelector('.pg2song audio').src = "Darling Can I Be Your Favorite.mp3";
    });

    const buttonElement4 = document.querySelector(`button[id="Aam_jeh_Munde"]`);
    buttonElement4.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://c.saavncdn.com/135/Aam-Jahe-Munde-Punjabi-2020-20240424043015-500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Aam_jeh_Munde..";
        document.querySelector('.pg2song audio').src = "Aam Jahe Munde - Parmish Verma.mp3";       
    });    
    const buttonElement5 = document.querySelector(`button[id="Future_mask-off_instrumental"]`);
    buttonElement5.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://upload.wikimedia.org/wikipedia/en/e/ef/Future_%E2%80%93_Mask_Off.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Future_mask-off_instrumental..";
        document.querySelector('.pg2song audio').src = "Future-Mask-Off-Instrumental-Prod.-By-Metro-Boomin-1.mp3";       
    });    
    const buttonElement6 = document.querySelector(`button[id="God_damn"]`);
    buttonElement6.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzvlEB5_x3hZvva8HZec46mjEaHWpEbF0zslrYIeDMgg&s.jpg";
        document.querySelector('.pg2tittle h2').innerText = "God_damn..";
        document.querySelector('.pg2song audio').src = "God Damn Ek Tha Raja 320 Kbps.mp3";       
    });    
    const buttonElement7    = document.querySelector(`button[id="Lamba_haini_Madam"]`);
    buttonElement7.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "laml.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Lamba_haini_Madam";
        document.querySelector('.pg2song audio').src = "Lamba Hai Madam Lamba Teri Kaan Kasam Le Lamba DJ Song.mp3";       
    });    
    const buttonElement8    = document.querySelector(`button[id="Unstoppable"]`);
    buttonElement8.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://c.saavncdn.com/781/Unstoppable-English-2017-20180918202942-500x500.jpg";
        document.querySelector('.pg2tittle h2').innerText = "Unstoppable";
        document.querySelector('.pg2song audio').src = "Unstoppable.mp3";       
    });    
    const buttonElement9    = document.querySelector(`button[id="wu-shan-clanxRide-it"]`);
    buttonElement9.addEventListener("click", function () {
      
        document.querySelector('.pg2image img').src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVB1B7aCgFBa1gmxhXwOX9zrf7tCJyvFg2FnMPtuXKCw&s";
        document.querySelector('.pg2tittle h2').innerText = "wu-shan-clanxRide-it...";
        document.querySelector('.pg2song audio').src = "Wushanclan.mp3";       
    });    
}, 0);
    document.querySelector('.pg2song audio').controls = true;
    // document.querySelector('.pg2song audio').autoplay = true;
