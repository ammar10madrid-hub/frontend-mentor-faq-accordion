const buttons = document.querySelectorAll('.question-section');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        const accordion = button.closest('.accordion');
        const image = button.querySelector('img');
        buttons.forEach((otherButton) => {
            if (otherButton !== button) {
                otherButton.closest('.accordion').classList.remove('active');
                otherButton.setAttribute('aria-exapanded', 'false');
                otherButton.querySelector('img').src = "./assets/images/icon-plus.svg";

            }
        })

        const isOpen = accordion.classList.toggle('active');
        button.setAttribute('aria-expanded', isOpen) ;
        image.src = isOpen ? "./assets/images/icon-minus.svg"
        : "./assets/images/icon-plus.svg";
    })
})