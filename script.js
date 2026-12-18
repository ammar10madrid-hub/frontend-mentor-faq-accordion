const buttons = document.querySelectorAll('.question-section');
const answers = document.querySelectorAll('.answer');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        answers.classList.toggle('active');
    })
})