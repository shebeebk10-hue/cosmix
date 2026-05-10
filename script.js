document.addEventListener('DOMContentLoaded', function () {
    
    const swiper = new Swiper('.planetSwiper', {
        slidesPerView: 1,
        spaceBetween: 30,
        loop: true,
        autoplay: {
            delay: 2500,
            disableOnInteraction: false,
        },
        breakpoints: {
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 4,
            }
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
    });

});