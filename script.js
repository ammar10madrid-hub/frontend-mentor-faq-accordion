const buttons = document.querySelectorAll('.question-section');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const accordion = button.closest('.accordion');
        const image = button.querySelector('img');

        const isOpen = accordion.classList.toggle('active');
        button.setAttribute('aria-expanded', isOpen) ;
        image.src = isOpen ? "./assets/images/icon-minus.svg"
        : "./assets/images/icon-plus.svg";
    })
})