let back = document.getElementsByClassName("Dark")
let backy = document.getElementsByClassName("lumlum")

function toggleDarkMode() {
  if (bachy = back) {
  back = document.getElementsByClassName("light")
 } else {}
}
  const togglers = document.getElementById("button");
  togglers.addEventListener("click", function(){
    toggleDarkMode
  });



const menu = document.querySelector(".menu");
const menuItems = document.querySelectorAll(".menuItem");
const hamburger= document.querySelector(".hamburger");
const closeIcon= document.querySelector(".closeIcon");
const menuIcon = document.querySelector(".menuIcon");

function toggleMenu() {
    console.log(menuItems);
  if (menu.classList.contains("showMenu")) {
    menu.classList.remove("showMenu");
    closeIcon.style.display = "none";
    menuIcon.style.display = "block";
  } else {
    menu.classList.add("showMenu");
    closeIcon.style.display = "block";
    menuIcon.style.display = "none";
  }
}

hamburger.addEventListener("click", toggleMenu);

menuItems.forEach( 

  function(menuItem) { 

    menuItem.addEventListener("click", toggleMenu);

  }

)