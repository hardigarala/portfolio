    
        // Sample data for demonstration
        const sampleQuizzes = [
            {
                id: 1,
                title: "General Knowledge Quiz",
                description: "Test your knowledge on various topics from history to science.",
                questions: 10,
                author: "QuizMaster Team",
                createdAt: "2023-05-15"
            },
            {
                id: 2,
                title: "JavaScript Fundamentals",
                description: "A quiz for beginners to test their JavaScript knowledge.",
                questions: 8,
                author: "CodeWizard",
                createdAt: "2023-06-22"
            },
            {
                id: 3,
                title: "World Capitals",
                description: "How well do you know the capitals of countries around the world?",
                questions: 12,
                author: "GeographyExpert",
                createdAt: "2023-07-10"
            },
            {
                id: 4,
                title: "Movie Trivia",
                description: "Test your knowledge of famous movies and actors.",
                questions: 15,
                author: "FilmBuff",
                createdAt: "2023-08-05"
            }
        ];

        // Sample quiz data for taking
        const sampleQuizData = {
            id: 1,
            title: "General Knowledge Quiz",
            description: "Test your knowledge on various topics from history to science.",
            questions: [
                {
                    id: 1,
                    text: "What is the capital of France?",
                    options: [
                        { id: 1, text: "London" },
                        { id: 2, text: "Berlin" },
                        { id: 3, text: "Paris", correct: true },
                        { id: 4, text: "Madrid" }
                    ]
                },
                {
                    id: 2,
                    text: "Which planet is known as the Red Planet?",
                    options: [
                        { id: 1, text: "Venus" },
                        { id: 2, text: "Mars", correct: true },
                        { id: 3, text: "Jupiter" },
                        { id: 4, text: "Saturn" }
                    ]
                },
                {
                    id: 3,
                    text: "Who painted the Mona Lisa?",
                    options: [
                        { id: 1, text: "Vincent van Gogh" },
                        { id: 2, text: "Pablo Picasso" },
                        { id: 3, text: "Leonardo da Vinci", correct: true },
                        { id: 4, text: "Michelangelo" }
                    ]
                }
            ]
        };

        // Current state
        let currentSection = "home";
        let currentQuiz = null;
        let currentQuestionIndex = 0;
        let userAnswers = [];
        let quizQuestions = [];

        // DOM Elements
        const sections = document.querySelectorAll('.section');
        const navLinks = document.querySelectorAll('.nav-link');
        const authButtons = document.querySelectorAll('.auth-buttons button');
        const ctaButtons = document.querySelectorAll('.cta-buttons button');
        const authTabs = document.querySelectorAll('.auth-tab');
        const authForms = document.querySelectorAll('.auth-form');

        // Initialize the application
        function init() {
            // Set up event listeners
            setupEventListeners();
            
            // Load sample quizzes
            loadQuizList();
            
            // Show home section by default
            showSection('home');
        }

        // Set up all event listeners
        function setupEventListeners() {
            // Navigation links
            navLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const section = e.target.getAttribute('data-section');
                    showSection(section);
                });
            });

            // Authentication buttons
            authButtons.forEach(button => {
                button.addEventListener('click', () => {
                    showSection('authentication');
                });
            });

            // CTA buttons
            ctaButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const section = e.target.getAttribute('data-section');
                    showSection(section);
                });
            });

            // Auth tabs
            authTabs.forEach(tab => {
                tab.addEventListener('click', () => {
                    const tabName = tab.getAttribute('data-tab');
                    switchAuthTab(tabName);
                });
            });

            // Quiz creation
            document.getElementById('add-question-btn').addEventListener('click', addQuestion);
            document.getElementById('save-quiz-btn').addEventListener('click', saveQuiz);

            // Quiz taking
            document.getElementById('next-question').addEventListener('click', nextQuestion);
            document.getElementById('prev-question').addEventListener('click', prevQuestion);
            document.getElementById('submit-quiz').addEventListener('click', submitQuiz);

            // Footer links
            document.querySelectorAll('.footer-links a').forEach(link => {
                link.addEventListener('click', (e) => {
                    if (e.target.hasAttribute('data-section')) {
                        e.preventDefault();
                        const section = e.target.getAttribute('data-section');
                        showSection(section);
                    }
                });
            });
        }

        // Show a specific section and hide others
        function showSection(sectionName) {
            // Hide all sections
            sections.forEach(section => {
                section.classList.add('hidden');
            });

            // Show the requested section
            document.getElementById(sectionName).classList.remove('hidden');
            
            // Update current section
            currentSection = sectionName;
            
            // Update active nav link
            navLinks.forEach(link => {
                if (link.getAttribute('data-section') === sectionName) {
                    link.classList.add('active');
                } else {
                    link.classList.remove('active');
                }
            });

            // Special handling for specific sections
            if (sectionName === 'quiz-list') {
                loadQuizList();
            } else if (sectionName === 'quiz-creation') {
                initializeQuizCreation();
            }
        }

        // Switch between login and register tabs
        function switchAuthTab(tabName) {
            authTabs.forEach(tab => {
                if (tab.getAttribute('data-tab') === tabName) {
                    tab.classList.add('active');
                } else {
                    tab.classList.remove('active');
                }
            });

            authForms.forEach(form => {
                if (form.id === `${tabName}-form`) {
                    form.classList.add('active');
                } else {
                    form.classList.remove('active');
                }
            });
        }

        // Load quiz list
        function loadQuizList() {
            const container = document.getElementById('quizzes-container');
            container.innerHTML = '';

            sampleQuizzes.forEach(quiz => {
                const quizCard = document.createElement('div');
                quizCard.className = 'quiz-card';
                quizCard.innerHTML = `
                    <div class="quiz-card-header">
                        <h3>${quiz.title}</h3>
                    </div>
                    <div class="quiz-card-body">
                        <p>${quiz.description}</p>
                        <div class="quiz-meta">
                            <span><i class="fas fa-question-circle"></i> ${quiz.questions} questions</span>
                            <span><i class="fas fa-user"></i> ${quiz.author}</span>
                        </div>
                        <button class="btn btn-primary" style="width: 100%; margin-top: 15px;" data-quiz-id="${quiz.id}">Take Quiz</button>
                    </div>
                `;
                container.appendChild(quizCard);
            });

            // Add event listeners to take quiz buttons
            document.querySelectorAll('[data-quiz-id]').forEach(button => {
                button.addEventListener('click', (e) => {
                    const quizId = parseInt(e.target.getAttribute('data-quiz-id'));
                    startQuiz(quizId);
                });
            });
        }

        // Initialize quiz creation form
        function initializeQuizCreation() {
            const container = document.getElementById('questions-container');
            container.innerHTML = '';
            addQuestion();
        }

        // Add a new question to the quiz creation form
        function addQuestion() {
            const container = document.getElementById('questions-container');
            const questionCount = container.children.length + 1;
            
            const questionDiv = document.createElement('div');
            questionDiv.className = 'question-container';
            questionDiv.innerHTML = `
                <div class="form-group">
                    <label>Question ${questionCount}</label>
                    <input type="text" class="form-control question-text" placeholder="Enter your question">
                </div>
                <div class="options-container">
                    <div class="option-row">
                        <input type="radio" name="correct-${questionCount}" value="0" checked>
                        <input type="text" class="form-control option-text" placeholder="Option 1">
                    </div>
                    <div class="option-row">
                        <input type="radio" name="correct-${questionCount}" value="1">
                        <input type="text" class="form-control option-text" placeholder="Option 2">
                    </div>
                </div>
                <button class="btn btn-outline add-option">Add Option</button>
                <button class="btn btn-danger remove-question">Remove Question</button>
            `;
            
            container.appendChild(questionDiv);
            
            // Add event listeners for the new question
            const addOptionBtn = questionDiv.querySelector('.add-option');
            const removeQuestionBtn = questionDiv.querySelector('.remove-question');
            
            addOptionBtn.addEventListener('click', addOption);
            removeQuestionBtn.addEventListener('click', () => {
                questionDiv.remove();
                updateQuestionNumbers();
            });
        }

        // Add an option to a question
        function addOption(e) {
            const optionsContainer = e.target.parentElement.querySelector('.options-container');
            const optionCount = optionsContainer.children.length;
            
            const optionRow = document.createElement('div');
            optionRow.className = 'option-row';
            optionRow.innerHTML = `
                <input type="radio" name="${e.target.parentElement.querySelector('input[type="radio"]').name}" value="${optionCount}">
                <input type="text" class="form-control option-text" placeholder="Option ${optionCount + 1}">
            `;
            
            optionsContainer.appendChild(optionRow);
        }

        // Update question numbers after removal
        function updateQuestionNumbers() {
            const questions = document.querySelectorAll('.question-container');
            questions.forEach((question, index) => {
                const label = question.querySelector('label');
                label.textContent = `Question ${index + 1}`;
            });
        }

        // Save the created quiz
        function saveQuiz() {
            const title = document.getElementById('quiz-title').value;
            const description = document.getElementById('quiz-description').value;
            
            if (!title) {
                alert('Please enter a quiz title');
                return;
            }
            
            const questions = [];
            const questionContainers = document.querySelectorAll('.question-container');
            
            questionContainers.forEach(container => {
                const questionText = container.querySelector('.question-text').value;
                if (!questionText) return;
                
                const options = [];
                const optionInputs = container.querySelectorAll('.option-text');
                const correctIndex = parseInt(container.querySelector('input[type="radio"]:checked').value);
                
                optionInputs.forEach((input, index) => {
                    if (input.value) {
                        options.push({
                            id: index + 1,
                            text: input.value,
                            correct: index === correctIndex
                        });
                    }
                });
                
                if (options.length >= 2) {
                    questions.push({
                        id: questions.length + 1,
                        text: questionText,
                        options: options
                    });
                }
            });
            
            if (questions.length === 0) {
                alert('Please add at least one valid question with options');
                return;
            }
            
            // In a real app, you would save to a database
            alert(`Quiz "${title}" created successfully with ${questions.length} questions!`);
            showSection('home');
        }

        // Start a quiz
        function startQuiz(quizId) {
            // In a real app, you would fetch the quiz data from a database
            // For demo purposes, we're using the sample quiz data
            currentQuiz = sampleQuizData;
            currentQuestionIndex = 0;
            userAnswers = [];
            quizQuestions = currentQuiz.questions;
            
            showSection('quiz-taking');
            displayQuestion();
        }

        // Display the current question
        function displayQuestion() {
            const question = quizQuestions[currentQuestionIndex];
            
            document.getElementById('current-quiz-title').textContent = currentQuiz.title;
            document.getElementById('current-question').textContent = question.text;
            
            const optionsContainer = document.getElementById('options-container');
            optionsContainer.innerHTML = '';
            
            question.options.forEach(option => {
                const optionElement = document.createElement('div');
                optionElement.className = 'option-item';
                optionElement.textContent = option.text;
                optionElement.setAttribute('data-option-id', option.id);
                
                // Check if user has already selected this option
                const userAnswer = userAnswers.find(a => a.questionId === question.id);
                if (userAnswer && userAnswer.optionId === option.id) {
                    optionElement.classList.add('selected');
                }
                
                optionElement.addEventListener('click', () => {
                    // Remove selected class from all options
                    document.querySelectorAll('.option-item').forEach(item => {
                        item.classList.remove('selected');
                    });
                    
                    // Add selected class to clicked option
                    optionElement.classList.add('selected');
                    
                    // Save user's answer
                    saveAnswer(question.id, option.id);
                });
                
                optionsContainer.appendChild(optionElement);
            });
            
            // Update progress
            updateProgress();
            
            // Update navigation buttons
            document.getElementById('prev-question').disabled = currentQuestionIndex === 0;
            document.getElementById('next-question').style.display = 
                currentQuestionIndex === quizQuestions.length - 1 ? 'none' : 'inline-block';
            document.getElementById('submit-quiz').style.display = 
                currentQuestionIndex === quizQuestions.length - 1 ? 'inline-block' : 'none';
        }

        // Save user's answer
        function saveAnswer(questionId, optionId) {
            const existingAnswerIndex = userAnswers.findIndex(a => a.questionId === questionId);
            
            if (existingAnswerIndex !== -1) {
                userAnswers[existingAnswerIndex].optionId = optionId;
            } else {
                userAnswers.push({
                    questionId: questionId,
                    optionId: optionId
                });
            }
        }

        // Update progress bar and text
        function updateProgress() {
            const progress = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
            document.getElementById('quiz-progress').style.width = `${progress}%`;
            document.getElementById('progress-text').textContent = 
                `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        }

        // Go to next question
        function nextQuestion() {
            if (currentQuestionIndex < quizQuestions.length - 1) {
                currentQuestionIndex++;
                displayQuestion();
            }
        }

        // Go to previous question
        function prevQuestion() {
            if (currentQuestionIndex > 0) {
                currentQuestionIndex--;
                displayQuestion();
            }
        }

        // Submit the quiz
        function submitQuiz() {
            // Calculate score
            let correctCount = 0;
            const results = [];
            
            quizQuestions.forEach(question => {
                const userAnswer = userAnswers.find(a => a.questionId === question.id);
                const correctOption = question.options.find(o => o.correct);
                const isCorrect = userAnswer && userAnswer.optionId === correctOption.id;
                
                if (isCorrect) correctCount++;
                
                results.push({
                    question: question.text,
                    userAnswer: userAnswer ? question.options.find(o => o.id === userAnswer.optionId).text : 'Not answered',
                    correctAnswer: correctOption.text,
                    isCorrect: isCorrect
                });
            });
            
            const scorePercentage = Math.round((correctCount / quizQuestions.length) * 100);
            
            // Display results
            document.getElementById('score-percentage').textContent = `${scorePercentage}%`;
            document.getElementById('correct-answers').textContent = correctCount;
            document.getElementById('total-questions').textContent = quizQuestions.length;
            
            let scoreText = '';
            if (scorePercentage >= 90) scoreText = 'Excellent!';
            else if (scorePercentage >= 70) scoreText = 'Good Job!';
            else if (scorePercentage >= 50) scoreText = 'Not Bad!';
            else scoreText = 'Keep Practicing!';
            
            document.getElementById('score-text').textContent = scoreText;
            
            // Display detailed results
            const resultsDetails = document.getElementById('results-details');
            resultsDetails.innerHTML = '';
            
            results.forEach((result, index) => {
                const resultItem = document.createElement('div');
                resultItem.className = `result-item ${result.isCorrect ? 'correct' : 'incorrect'}`;
                resultItem.innerHTML = `
                    <h4>Question ${index + 1}: ${result.question}</h4>
                    <p><strong>Your answer:</strong> ${result.userAnswer}</p>
                    <p><strong>Correct answer:</strong> ${result.correctAnswer}</p>
                `;
                resultsDetails.appendChild(resultItem);
            });
            
            showSection('quiz-results');
        }

        // Initialize the app when DOM is loaded
        document.addEventListener('DOMContentLoaded', init);
       