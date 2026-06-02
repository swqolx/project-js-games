const subFooterBtn = document.querySelector(".btn-footer")
const closeFooterBtn = document.querySelector(".close-btn-footer")
const allModalFoot = document.querySelector("#footerModal")
const footerInput = document.querySelector(".input-footer")

if (subFooterBtn && allModalFoot) {
  subFooterBtn.addEventListener("click", () => {
      if (footerInput && footerInput.value.includes("@")) {
      footerInput.value = ""; 
       allModalFoot.style.display = "flex";
    }else{
        alert("Please enter a valid email address with @");
    }
   
    
  });
}

if (closeFooterBtn && allModalFoot) {
  closeFooterBtn.addEventListener("click", () => {
    allModalFoot.style.display = "none";
  });
}

