let lidhjet = document.querySelectorAll("nav ul li a");

let faqjaAktuale = window.location.pathname.split("/").pop();

lidhjet.forEach(function(lidhja){
    if(lidhja.getAttribute("href")== faqjaAktuale){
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

let butoniJoin = document.querySelector(".our-impact .btn");

if(butoniJoin){
    butoniJoin.addEventListener("click", function(){
        alert("Welcome to Brighter Future! Thank you for joining our community.");
    });
}

let footerText =  document.querySelector("footer p");

if(footerText){
    footerText.innerHTML = "&copy; " + new Date().getFullYear() + " Give Every Child a Brighter Future. All Rights Reserved.";
}

