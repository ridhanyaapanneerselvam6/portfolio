
/* Welcome Message */

window.onload = function() {
    alert("Welcome to Student Portfolio!");
};

/* Navigation Click Message */

let links = document.querySelectorAll("nav a");

links.forEach(function(link) {

    link.addEventListener("click", function() {

        console.log("You selected: " + link.innerText);

    });

});
