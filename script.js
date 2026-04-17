document.addEventListener('DOMContentLoaded', () => {

    /* ==============================
       1. Dark Mode Toggle
       ============================== */
    const darkModeBtn = document.getElementById('dark-mode-btn');
    const body = document.body;

    darkModeBtn.addEventListener('click', () => {
        if (body.classList.contains('light-mode')) {
            body.classList.replace('light-mode', 'dark-mode');
            darkModeBtn.innerHTML = '☀️ Light Mode';
        } else {
            body.classList.replace('dark-mode', 'light-mode');
            darkModeBtn.innerHTML = '🌙 Dark Mode';
        }
    });

    /* ==============================
       2. How RNN Works Visualization
       ============================== */
    const vizBtn = document.getElementById('viz-btn');
    const vizReset = document.getElementById('viz-reset');
    
    const step1 = document.getElementById('step-1');
    const arrow12 = document.getElementById('arrow-1-2');
    const step2 = document.getElementById('step-2');
    const arrow23 = document.getElementById('arrow-2-3');
    const step3 = document.getElementById('step-3');

    let vizTimeout1, vizTimeout2, vizTimeout3, vizTimeout4, vizTimeout5;

    vizBtn.addEventListener('click', () => {
        // Reset First
        resetViz();
        vizBtn.disabled = true;

        // Step 1
        vizTimeout1 = setTimeout(() => { step1.classList.add('active'); }, 500);
        // Arrow to 2
        vizTimeout2 = setTimeout(() => { arrow12.classList.add('active'); }, 1500);
        // Step 2
        vizTimeout3 = setTimeout(() => { step2.classList.add('active'); }, 2500);
        // Arrow to 3
        vizTimeout4 = setTimeout(() => { arrow23.classList.add('active'); }, 3500);
        // Step 3
        vizTimeout5 = setTimeout(() => { 
            step3.classList.add('active'); 
            vizBtn.disabled = false;
        }, 4500);
    });

    vizReset.addEventListener('click', resetViz);

    function resetViz() {
        clearTimeout(vizTimeout1);
        clearTimeout(vizTimeout2);
        clearTimeout(vizTimeout3);
        clearTimeout(vizTimeout4);
        clearTimeout(vizTimeout5);
        vizBtn.disabled = false;
        
        step1.classList.remove('active');
        arrow12.classList.remove('active');
        step2.classList.remove('active');
        arrow23.classList.remove('active');
        step3.classList.remove('active');
    }

    /* ==============================
       3. Simple Math Example calculation
       ============================== */
    const calcBtn = document.getElementById('calc-step-btn');
    const calcResults = document.getElementById('calc-results');

    // Given Constants
    const X = [1, 2, 3];
    const Wx = 0.5;
    const Wh = 0.8;
    let h_prev = 0;
    let currentStep = 0;

    calcBtn.addEventListener('click', () => {
        if (currentStep < X.length) {
            const xt = X[currentStep];
            // Math Formula: ht = tanh(Wx*xt + Wh*ht-1)
            const ht_raw = (Wx * xt) + (Wh * h_prev);
            const ht = Math.tanh(ht_raw);

            // Create step element
            const p = document.createElement('p');
            p.className = 'calc-step';
            p.innerHTML = `<strong>Step ${currentStep + 1} (x = ${xt}):</strong> h<sub>${currentStep + 1}</sub> = tanh((0.5 × ${xt}) + (0.8 × ${h_prev.toFixed(4)})) <br> 
                           &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; = tanh(${ht_raw.toFixed(4)}) = <strong>${ht.toFixed(4)}</strong>`;
            
            calcResults.appendChild(p);

            // Update variables for next step
            h_prev = ht;
            currentStep++;

            if (currentStep === X.length) {
                calcBtn.disabled = true;
                calcBtn.innerHTML = "Calculations Complete!";
                // Add reset button dynamically
                const rBtn = document.createElement('button');
                rBtn.className = 'btn-outline';
                rBtn.style.marginTop = '10px';
                rBtn.innerText = 'Reset Math';
                rBtn.onclick = () => {
                    currentStep = 0;
                    h_prev = 0;
                    calcResults.innerHTML = '';
                    calcBtn.disabled = false;
                    calcBtn.innerHTML = '👉 Calculate Next Step';
                    rBtn.remove();
                };
                calcResults.appendChild(rBtn);
            }
        }
    });

    /* ==============================
       4. Interactive Quiz
       ============================== */
    const quizData = [
        {
            question: "Why do standard Artificial Neural Networks (ANN) fail with sequence data?",
            a: "They don't have enough layers",
            b: "They process inputs independently and have no memory",
            c: "They are too fast",
            d: "They only accept text",
            correct: "b"
        },
        {
            question: "Which of the following is a real-life use case of RNNs?",
            a: "Predicting house prices from square footage",
            b: "Image classification (cats vs dogs)",
            c: "Next word prediction in WhatsApp",
            d: "Sorting numbers",
            correct: "c"
        },
        {
            question: "What is a major limitation of a basic RNN?",
            a: "It can only run on supercomputers",
            b: "It is too new",
            c: "It remembers irrelevant data forever",
            d: "Vanishing gradient problem (forgetting early context)",
            correct: "d"
        },
        {
            question: "What does the 'Hidden State' in an RNN act as?",
            a: "A password",
            b: "The network's memory of past inputs",
            c: "A hidden virus",
            d: "The final prediction",
            correct: "b"
        },
        {
            question: "To solve the Vanishing Gradient problem, what advanced architectures were invented?",
            a: "LSTM and GRU",
            b: "CNN and ANN",
            c: "HTML and CSS",
            d: "SVG and Canvas",
            correct: "a"
        }
    ];

    const questionEl = document.getElementById("question-text");
    const optionsEl = document.getElementById("quiz-options");
    const qNumEl = document.getElementById("q-num");
    const quizContainer = document.getElementById("quiz-question-box");
    const resultEl = document.getElementById("quiz-result");
    const scoreEl = document.getElementById("quiz-score");
    const retryBtn = document.getElementById("retry-btn");

    let currentQuiz = 0;
    let score = 0;

    function loadQuiz() {
        const currentQuizData = quizData[currentQuiz];
        qNumEl.innerText = currentQuiz + 1;
        questionEl.innerText = currentQuizData.question;
        
        optionsEl.innerHTML = `
            <button class="quiz-option" data-answer="a">${currentQuizData.a}</button>
            <button class="quiz-option" data-answer="b">${currentQuizData.b}</button>
            <button class="quiz-option" data-answer="c">${currentQuizData.c}</button>
            <button class="quiz-option" data-answer="d">${currentQuizData.d}</button>
        `;

        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => selectAnswer(e, btn));
        });
    }

    function selectAnswer(e, selectedBtn) {
        // Disable all options momentarily
        const buttons = document.querySelectorAll('.quiz-option');
        buttons.forEach(btn => btn.disabled = true);

        const answer = selectedBtn.getAttribute('data-answer');
        
        if (answer === quizData[currentQuiz].correct) {
            score++;
            selectedBtn.classList.add('correct');
        } else {
            selectedBtn.classList.add('wrong');
            // Show correct answer
            buttons.forEach(btn => {
                if(btn.getAttribute('data-answer') === quizData[currentQuiz].correct) {
                    btn.classList.add('correct');
                }
            });
        }

        setTimeout(() => {
            currentQuiz++;
            if (currentQuiz < quizData.length) {
                loadQuiz();
            } else {
                showResult();
            }
        }, 1500); // 1.5 seconds delay before next question
    }

    function showResult() {
        quizContainer.classList.add("hidden");
        resultEl.classList.remove("hidden");
        scoreEl.innerText = score;
    }

    retryBtn.addEventListener("click", () => {
        currentQuiz = 0;
        score = 0;
        quizContainer.classList.remove("hidden");
        resultEl.classList.add("hidden");
        loadQuiz();
    });

    // Initialize Quiz
    loadQuiz();

});
