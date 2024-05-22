// Get the hamburger element
var hamburger = document.getElementById('hamburger');

// Add a click event listener to the hamburger element
hamburger.addEventListener('click', function() {
  // Get the stuff inside the hamburger element
  var stuff = document.getElementById('stuff');

  // Toggle the display property of the stuff element
  if (stuff.style.display === 'none' || stuff.style.display === '') {
    stuff.style.display = 'block';
  } else {
    stuff.style.display = 'none';
  }
});





// MINOR SCRIPTING

let search = document.getElementById("search").addEventListener("click",(params) => {
  alert("This Feature is not available at this time..")
}
)

let language = document.querySelector(".language").addEventListener("click",(params) => {
  alert("Changing Default Language is not Allowed!!")
}
)