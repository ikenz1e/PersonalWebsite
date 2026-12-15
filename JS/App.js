function animateMobileNavIconComponent(){
    document.getElementById("mobile-nav-icon").classList.toggle("change");
    toggleMobileNavView();
}

function toggleMobileNavView(){
    let navView = document.getElementById("mobile-nav");

    if(document.getElementById("mobile-nav-icon").classList.contains("change")){
        navView.style.display = "flex";
    }else{
        navView.style.display = "none";
    }

}

document.addEventListener("DOMContentLoaded", () => {
    let mobileNavIcon = document.getElementById("mobile-nav-icon");

    mobileNavIcon.addEventListener("click", animateMobileNavIconComponent);
})