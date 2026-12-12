let lidhjet = document.querySelectorAll("nav ul li a");

let faqjaAktuale = window.location.pathname.split("/").pop();

lidhjet.forEach(function(lidhja){
    if(lidhja.getAttribute("href") == faqjaAktuale){
        lidhja.style.color = "#269a77";
    }
});

let header = document.querySelector("header");

window.addEventListener("scroll", function(){
    if(window.scrollY > 50){
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.15)";
    }else{
        header.style.boxShadow = "none";
    }
});

let butoniDonate = document.querySelector(".hero .btn");

if(butoniDonate){
    butoniDonate.addEventListener("click", function(){
        alert("Thank you for supporting Brighter Future!");
    });
}

let footerText = document.querySelector("footer p");

if(footerText){
    footerText.innerHTML = "&copy; " + new Date().getFullYear() +
    " Give Every Child a Brighter Future. All Rights Reserved.";
}