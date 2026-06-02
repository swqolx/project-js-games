const btnHeader = document.querySelector(".btn-header");
const imgBtnHeader = document.querySelector(".img-btn-header")
btnHeader.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if(document.body.classList.contains("dark-theme")){
 imgBtnHeader.src = "./img/moon-removebg-preview.png";
    btnHeader.style.backgroundColor= "#b7308e";
    }else{
        imgBtnHeader.src = "./img/sun-removebg-preview.png";
         btnHeader.style.backgroundColor= "#fffcfe"
    }
   
})
