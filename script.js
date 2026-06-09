const themetoggle = document.querySelector(".theme-toggle");

(() => {
   const savedTheme = localStorage.getItem("theme");
   const systemprefersDark = window.matchMedia("(prefers-color-schme : dark").matches;

   const isdarktheme = savedTheme === "dark" || (!savedTheme && systemprefersDark);
   document.body.classList.toggle("dark-theme" , isdarktheme);
   themetoggle.querySelector("i").className = isdarktheme ? "fa-solid fa-sun" : "fa solid fa-moon";

})();

const toggleTheme = () => {
    const isDarktheme = document.body.classList.toggle("dark-theme");
    localStorage.setItem("theme" , isDarktheme? "dark" : "light"); 
    themetoggle.querySelector("i").className = isDarktheme? "fa-solid fa-sun" : "fa-solid fa-moon";
    
};

themetoggle.addEventListener("click" , toggleTheme);