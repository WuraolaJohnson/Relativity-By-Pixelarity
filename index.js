//Fade out overlay effect on loading the page
window.addEventListener('load', () => {
    const overlay = document.querySelector('.main_overlay');

    overlay.classList.remove('active');
    
    overlay.classList.add('transparent');

});

//Header change on scroll effect
window.addEventListener('scroll', function() {
    const header = document.getElementById('header');
    const div = document.getElementById('front');
    
    const divBottom = div.getBoundingClientRect().bottom;

    if (divBottom <= 0) {

        header.classList.add('alt');
    } 

    else {

        header.classList.remove('alt');
    }
});
