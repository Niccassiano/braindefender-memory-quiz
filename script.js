document.addEventListener('DOMContentLoaded', () => {
    const quizData = [
        {
            question: "Do you often find yourself forgetting where you put your keys or phone?",
            options: [
                "Rarely, I'm very organized.",
                "Sometimes, it happens to everyone.",
                "Yes, quite often, it's a daily struggle.",
                "Always, I feel like I'm constantly searching."
            ]
        },
        {
            question: "Have you noticed it's harder to recall names of people you've recently met?",
            options: [
                "Not at all, I have a great memory for names.",
                "Occasionally, but I can usually remember later.",
                "Yes, it's becoming a frequent issue.",
                "Absolutely, I struggle to remember names even right after an introduction."
            ]
        },
        {
            question: "Do you have trouble staying focused during conversations or while reading a book?",
            options: [
                "No, I can concentrate for long periods.",
                "Sometimes, but I can usually regain focus.",
                "Yes, my mind often wanders off.",
                "Almost always, it feels impossible to stay on track."
            ]
        },
        {
            question: "How often do you forget appointments or important dates?",
            options: [
                "Never, I use a calendar and remember easily.",
                "Sometimes, but usually minor ones.",
                "A few times a month, it's a concern for me.",
                "All the time, I rely on others to remind me."
            ]
        },
        {
            question: "Do you feel like your mental clarity and sharpness are declining with age?",
            options: [
                "Not at all, I feel as sharp as ever.",
                "A little bit, but I think it's normal.",
                "Yes, I feel a noticeable decline.",
                "Definitely, I feel like my brain is in a constant fog."
            ]
        }
    ];

    let currentQuestionIndex = 0;
    const quizEl = document.getElementById('quiz');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');
    const progressBar = document.querySelector('.progress-bar');
    const salesPageUrl = "https://atlls.SEUDOMINIOAQUI.com/click/1"; // Coloque a URL DA PAGINA COM A VSL AQUI

    function loadQuestion() {
        if (currentQuestionIndex < quizData.length) {
            const questionData = quizData[currentQuestionIndex];
            const questionCard = document.createElement('div');
            questionCard.classList.add('question-card');
            
            questionCard.innerHTML = `
                <h2>Question ${currentQuestionIndex + 1}/${quizData.length}</h2>
                <p>${questionData.question}</p>
                <div class="options-container">
                    ${questionData.options.map((option, index) => `
                        <button class="option-btn" data-index="${index}">${option}</button>
                    `).join('')}
                </div>
            `;
            
            // Animação de entrada da pergunta
            quizEl.innerHTML = '';
            quizEl.appendChild(questionCard);
            setTimeout(() => questionCard.style.transform = 'scale(1)', 50);

            const optionButtons = questionCard.querySelectorAll('.option-btn');
            optionButtons.forEach(button => {
                button.addEventListener('click', () => {
                    optionButtons.forEach(btn => btn.classList.remove('selected'));
                    button.classList.add('selected');
                });
            });

            updateProgress();
            updateNavigationButtons();

        } else {
            // Se todas as perguntas foram respondidas, redireciona
            window.location.href = salesPageUrl;
        }
    }

    function updateProgress() {
        const progress = (currentQuestionIndex / quizData.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function updateNavigationButtons() {
        if (currentQuestionIndex === 0) {
            prevBtn.classList.add('hidden');
        } else {
            prevBtn.classList.remove('hidden');
        }

        if (currentQuestionIndex === quizData.length - 1) {
            nextBtn.textContent = 'Finish';
        } else {
            nextBtn.textContent = 'Next';
        }
    }

    nextBtn.addEventListener('click', () => {
        const selectedOption = quizEl.querySelector('.option-btn.selected');
        if (selectedOption) {
            // Animação de saída da pergunta
            const currentCard = quizEl.querySelector('.question-card');
            currentCard.style.transform = 'scale(0.9)';
            currentCard.style.opacity = '0';

            setTimeout(() => {
                currentQuestionIndex++;
                loadQuestion();
            }, 300); // Espera a animação de saída antes de carregar a próxima
        } else {
            alert("Please select an answer to continue.");
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            // Animação de saída da pergunta atual
            const currentCard = quizEl.querySelector('.question-card');
            currentCard.style.transform = 'scale(0.9)';
            currentCard.style.opacity = '0';

            setTimeout(() => {
                currentQuestionIndex--;
                loadQuestion();
            }, 300); // Espera a animação de saída
        }
    });

    // Inicia o quiz de memoria para o BrainDefender
    loadQuestion();
});