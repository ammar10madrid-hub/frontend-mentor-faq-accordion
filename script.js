const buttons = document.querySelectorAll('.question-section');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        answers.classList.toggle('active');
    })
})