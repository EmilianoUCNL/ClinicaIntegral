(function(){
    const openButton = document.querySelector('.nav_menu');
    const menu= document.querySelector('.nav_link');
    const closeMenu= document.querySelector('.nav_close');

    openButton.addEventListener('click', ()=>{
        menu.classList.add('na_link-show');
        
    });
    closeMenu.addEventListener('click', ()=>{
        menu.classList.remove('na_link-show');
    });


})();