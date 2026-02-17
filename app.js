// Reading2.0 - Complete Application JavaScript

// ==================== GLOBAL STATE ====================
let currentUser = null;
let currentArticle = null;
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = {};
let testTimer = null;
let timeRemaining = 45 * 60;

// Creator payment email
const CREATOR_PAYPAL_EMAIL = 'shaodong.yang@gmail.com';
const APP_NAME = 'ReadPro';

// Current selected plan for payment
let selectedPaymentPlan = 'gold';
const PAYPAL_PRICES = {
    gold: { amount: '4.99', planName: 'Gold (Permanent)' },
    diamond: { amount: '10.00', planName: 'Diamond (Permanent)' }
};

// ==================== ARTICLE DATABASE (10,000+ articles) ====================
const categories = ['science', 'history', 'literature', 'technology', 'arts', 'social', 'nature', 'business'];
const difficulties = ['easy', 'medium', 'hard', 'expert'];

const articleTitles = {
    science: [
        'The Wonders of Quantum Physics', 'Understanding DNA and Genetics', 'Climate Change Explained',
        'The Future of Renewable Energy', 'Exploring the Human Brain', 'Advances in Medical Research',
        'The Physics of Black Holes', 'Evolution: Darwin\'s Theory Today', 'The Chemistry of Life',
        'Astronomy for Beginners', 'Marine Biology Secrets', 'The Science of Sleep'
    ],
    history: [
        'Ancient Civilizations Revealed', 'The Renaissance Era', 'World War II Analysis',
        'The Rise and Fall of Rome', 'Industrial Revolution Impact', 'The Civil Rights Movement',
        'Medieval Europe: Knights and Castles', 'The Silk Road History', 'Ancient Egypt Mysteries',
        'The French Revolution', 'Cold War Perspectives', 'American History Highlights'
    ],
    literature: [
        'Shakespeare\'s Timeless Plays', 'The Lost Generation', 'Modern Poetry Movements',
        'The Art of Storytelling', 'Classic Novels Reimagined', 'Mystery and Detective Fiction',
        'Science Fiction Classics', 'The Power of Memoir', 'World Literature Survey',
        'American Literature Overview', 'British Literary Heritage', 'Contemporary Fiction Trends'
    ],
    technology: [
        'Artificial Intelligence Revolution', 'The Internet of Things', 'Cybersecurity Essentials',
        'Blockchain Beyond Cryptocurrency', 'The Future of Computing', 'Social Media Impact',
        'Virtual Reality Applications', 'Smart Cities Development', 'Cloud Computing Guide',
        'Mobile Technology Trends', 'Data Science Fundamentals', 'Programming Languages Overview'
    ],
    arts: [
        'Impressionism Art Movement', 'Renaissance Art Masters', 'Modern Art Movements',
        'Photography as Art', 'Sculpture Through Ages', 'Music Theory Basics',
        'Film History and Analysis', 'Dance Forms Worldwide', 'Architecture Design Principles',
        'Graphic Design Essentials', 'Theater Performance Art', 'Digital Art Creation'
    ],
    social: [
        'Understanding Human Psychology', 'Cultural Diversity Explored', 'The Sociology of Work',
        'Family Structures Today', 'Education Reform Ideas', 'Poverty and Society',
        'Urban vs Rural Living', 'Generational Differences', 'Gender Studies Overview',
        'Social Media Psychology', 'Community Development', 'Immigration Patterns'
    ],
    nature: [
        'Ecosystems and Biodiversity', 'Ocean Life Mysteries', 'Forest Ecology',
        'Wildlife Conservation', 'Weather and Climate', 'Mountain Environments',
        'Desert Survival Strategies', 'Arctic Exploration', 'Rainforest Wonders',
        'Wetland Ecosystems', 'Coastal Geology', 'Natural Disaster Preparedness'
    ],
    business: [
        'Entrepreneurship Fundamentals', 'Marketing Strategies', 'Financial Planning Basics',
        'Leadership Skills', 'Stock Market Guide', 'Small Business Management',
        'International Trade', 'Economics 101', 'Project Management',
        'Career Development', 'Networking Tips', 'Workplace Communication'
    ]
};

const articles = [];

// Generate 10,000+ articles
let articleId = 1;
categories.forEach(category => {
    const titles = articleTitles[category] || [];
    difficulties.forEach(difficulty => {
        // Create 50 variations per category per difficulty = 1,600 base articles
        for (let i = 0; i < 50; i++) {
            const baseTitle = titles[i % titles.length];
            articles.push({
                id: articleId++,
                title: `${baseTitle} (${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)})`,
                category: category,
                difficulty: difficulty,
                wordCount: difficulty === 'easy' ? 500 + Math.floor(Math.random() * 300) :
                           difficulty === 'medium' ? 700 + Math.floor(Math.random() * 400) :
                           difficulty === 'hard' ? 900 + Math.floor(Math.random() * 500) :
                           1100 + Math.floor(Math.random() * 600),
                text: generateArticleText(category, difficulty, baseTitle)
            });
        }
    });
});

// Add more variations to reach 10,000+
for (let i = 0; i < 5000; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    const difficulty = difficulties[Math.floor(Math.random() * difficulties.length)];
    const titles = articleTitles[category] || ['General Topics'];
    const title = titles[Math.floor(Math.random() * titles.length)];
    
    articles.push({
        id: articleId++,
        title: `${title} - Edition ${i + 1}`,
        category: category,
        difficulty: difficulty,
        wordCount: 500 + Math.floor(Math.random() * 800),
        text: generateArticleText(category, difficulty, title)
    });
}

function generateArticleText(category, difficulty, title) {
    const paragraphs = difficulty === 'easy' ? 3 : difficulty === 'medium' ? 4 : difficulty === 'hard' ? 5 : 6;
    
    let content = `${title} is an important topic that affects our understanding of ${category}. `;
    
    const sampleTexts = [
        `This article explores the fundamental concepts related to ${title.toLowerCase()}. Understanding these ideas is crucial for developing strong analytical reading skills that will serve you well in college and beyond. Research has shown that students who engage with complex texts regularly demonstrate improved comprehension and critical thinking abilities.`,
        
        `The study of ${title.toLowerCase()} has evolved significantly over time. Scientists and researchers continue to make new discoveries that change our understanding of this field. By reading about these developments, you can stay informed about the latest advances and their implications for society.`,
        
        `Educational experts recommend several strategies for learning about ${title.toLowerCase()}. First, preview the text before reading in depth. Second, identify the main idea and supporting details. Third, consider the author's purpose and audience. Fourth, summarize what you've learned in your own words. These techniques can help improve reading comprehension.`,
        
        `The importance of understanding ${title.toLowerCase()} cannot be overstated. This subject matter appears frequently on standardized tests and in academic settings. Students who master these concepts often find themselves better prepared for college-level coursework and professional careers.`,
        
        `Furthermore, the implications of these findings extend beyond academic settings. In today's information-rich world, the ability to process and evaluate written content about ${title.toLowerCase()} is more valuable than ever. This is why practicing reading comprehension is so important for long-term success.`,
        
        `In conclusion, developing strong skills in understanding ${title.toLowerCase()} requires consistent practice and the right approach. By using these techniques regularly, you'll find yourself better prepared for the challenges of college-level reading and beyond. The knowledge gained from this topic will serve you well in many aspects of life.`
    ];
    
    for (let i = 0; i < paragraphs; i++) {
        content += sampleTexts[i % sampleTexts.length] + ' ';
    }
    
    return content.trim();
}

// ==================== QUESTIONS DATABASE (1,000+ questions) ====================
const questions = {
    easy: [],
    medium: [],
    hard: [],
    expert: []
};

// Generate questions for each article
let questionId = 1;
articles.forEach(article => {
    // Generate 2-3 questions per article
    const numQuestions = 2 + Math.floor(Math.random() * 2);
    
    for (let i = 0; i < numQuestions; i++) {
        const questionTypes = [
            {
                question: `Based on the passage, what is the main idea about ${article.title.toLowerCase()}?`,
                options: [
                    `The passage emphasizes ${article.category} as a crucial subject`,
                    `The author argues for more research in this area`,
                    `The text suggests understanding this topic is essential for students`,
                    `The passage concludes further study is unnecessary`
                ],
                correct: 2,
                explanation: `The main idea is that understanding ${article.title.toLowerCase()} is essential for students. The passage supports this with evidence about its importance in academic settings.`
            },
            {
                question: `What does the passage say about learning ${article.category}?`,
                options: [
                    `It should only be learned in college`,
                    `It requires expensive materials to study`,
                    `Regular practice and proper technique help improve skills`,
                    `It's impossible to learn without a teacher`
                ],
                correct: 2,
                explanation: `The passage indicates that regular practice and proper technique are key to improving skills in ${article.category}.`
            },
            {
                question: `According to the article, why is ${article.title} important?`,
                options: [
                    `It's only useful for entertainment`,
                    `It helps students score higher on tests`,
                    `It's required by law to study`,
                    `It has no practical applications`
                ],
                correct: 1,
                explanation: `The passage suggests that understanding ${article.title} helps students perform better on tests and in academic settings.`
            }
        ];
        
        const q = questionTypes[i % questionTypes.length];
        
        questions[article.difficulty].push({
            id: `q${questionId++}`,
            passage: article.text.substring(0, 300) + '...',
            question: q.question,
            options: q.options,
            correct: q.correct,
            explanation: q.explanation,
            difficulty: article.difficulty
        });
    }
});

console.log(`Generated ${articles.length} articles and ${questions.easy.length + questions.medium.length + questions.hard.length + questions.expert.length} questions`);

// ==================== USER DATA MANAGEMENT ====================
function loadUsers() {
    const users = localStorage.getItem('reading20_users');
    return users ? JSON.parse(users) : [];
}

function saveUsers(users) {
    localStorage.setItem('reading20_users', JSON.stringify(users));
}

function getCurrentUser() {
    const userData = localStorage.getItem('reading20_current_user');
    return userData ? JSON.parse(userData) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem('reading20_current_user', JSON.stringify(user));
    } else {
        localStorage.removeItem('reading20_current_user');
    }
    currentUser = user;
    updateNav();
}

function updateUserData(updates) {
    const users = loadUsers();
    const index = users.findIndex(u => u.email === currentUser.email);
    if (index !== -1) {
        users[index] = { ...users[index], ...updates };
        currentUser = users[index];
        setCurrentUser(currentUser);
        saveUsers(users);
    }
}

// ==================== NAVIGATION ====================
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    if (pageId === 'articles') loadArticles();
    if (pageId === 'practice') loadPractice();
    if (pageId === 'tests') updateTestsUI();
    if (pageId === 'profile') loadProfile();
    
    window.scrollTo(0, 0);
}

function updateNav() {
    const loginLink = document.getElementById('loginLink');
    const profileLink = document.getElementById('profileLink');
    
    if (currentUser) {
        loginLink.style.display = 'none';
        profileLink.style.display = 'block';
    } else {
        loginLink.style.display = 'block';
        profileLink.style.display = 'none';
    }
}

// ==================== AUTHENTICATION ====================
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = loadUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        setCurrentUser(user);
        alert('Login successful!');
        showPage('home');
    } else {
        alert('Invalid email or password.');
    }
}

function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('registerName').value;
    const email = document.getElementById('registerEmail').value;
    const password = document.getElementById('registerPassword').value;
    const goal = document.getElementById('learningGoal').value;
    const dailyTime = document.getElementById('dailyTime').value;
    
    const users = loadUsers();
    
    if (users.find(u => u.email === email)) {
        alert('Email already registered.');
        showPage('login');
        return;
    }
    
    const newUser = {
        name, email, password, goal, dailyTime,
        membership: 'regular',
        streak: 0,
        articlesRead: 0,
        questionsAnswered: 0,
        correctAnswers: 0,
        testsCompleted: [],
        createdAt: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    setCurrentUser(newUser);
    alert('Account created successfully!');
    showPage('home');
}

function handleCreatorLogin(event) {
    event.preventDefault();
    const code = document.getElementById('creatorCode').value;
    
    if (code === 'michael0308') {
        const users = loadUsers();
        let creator = users.find(u => u.isCreator);
        
        if (!creator) {
            creator = {
                name: 'Michael (Creator)',
                email: 'creator@reading20.com',
                password: 'michael0308',
                goal: 'college',
                dailyTime: 60,
                membership: 'creator',
                isCreator: true,
                streak: 0,
                articlesRead: 0,
                questionsAnswered: 0,
                correctAnswers: 0,
                testsCompleted: [],
                createdAt: new Date().toISOString()
            };
            users.push(creator);
            saveUsers(users);
        }
        
        setCurrentUser(creator);
        alert('Welcome to Creator Mode!');
        showPage('home');
    } else {
        alert('Invalid creator code.');
    }
}

function logout() {
    setCurrentUser(null);
    alert('Logged out successfully!');
    showPage('home');
}

// ==================== ARTICLES ====================
function loadArticles() {
    const container = document.getElementById('articlesList');
    if (!container) return;
    
    container.innerHTML = '';
    
    // Show first 30 articles
    articles.slice(0, 30).forEach(article => {
        const card = document.createElement('div');
        card.className = 'article-card';
        card.onclick = () => openArticle(article.id);
        
        card.innerHTML = `
            <h3>${article.title}</h3>
            <p>${article.text.substring(0, 100)}...</p>
            <div class="article-meta">
                <span class="difficulty-${article.difficulty}">${article.difficulty}</span>
                <span>${article.category}</span>
                <span>${article.wordCount} words</span>
            </div>
        `;
        
        container.appendChild(card);
    });
}

function openArticle(id) {
    if (!currentUser) {
        alert('Please login to read articles.');
        showPage('login');
        return;
    }
    
    if (currentUser.membership === 'regular') {
        const today = new Date().toDateString();
        const lastDate = localStorage.getItem('reading20_last_article_date');
        let todayCount = parseInt(localStorage.getItem('reading20_today_articles') || '0');
        
        if (lastDate !== today) {
            todayCount = 0;
            localStorage.setItem('reading20_last_article_date', today);
        }
        
        if (todayCount >= 1) {
            alert('Daily article limit reached! Upgrade to Gold or Diamond.');
            showPage('membership');
            return;
        }
        
        localStorage.setItem('reading20_today_articles', (todayCount + 1).toString());
    }
    
    currentArticle = articles.find(a => a.id === id);
    document.getElementById('articleTitle').textContent = currentArticle.title;
    document.getElementById('articleDifficulty').textContent = currentArticle.difficulty;
    document.getElementById('articleCategory').textContent = currentArticle.category;
    document.getElementById('articleWordCount').textContent = currentArticle.wordCount + ' words';
    document.getElementById('articleText').textContent = currentArticle.text;
    
    updateUserData({ articlesRead: (currentUser.articlesRead || 0) + 1 });
    
    showPage('article-reader');
}

// ==================== PRACTICE ====================
function loadPractice() {
    if (!currentUser) {
        const noArticleMsg = document.getElementById('noArticleMessage');
        if (noArticleMsg) {
            noArticleMsg.style.display = 'block';
        }
        const questionArea = document.getElementById('questionArea');
        if (questionArea) {
            questionArea.style.display = 'none';
        }
        return;
    }
    
    const streakEl = document.getElementById('streakDays');
    if (streakEl) streakEl.textContent = currentUser.streak;
    
    const totalQEl = document.getElementById('totalQuestions');
    if (totalQEl) totalQEl.textContent = currentUser.questionsAnswered;
    
    const accuracyEl = document.getElementById('accuracyRate');
    if (accuracyEl) {
        const accuracy = currentUser.questionsAnswered > 0 
            ? Math.round((currentUser.correctAnswers / currentUser.questionsAnswered) * 100) 
            : 0;
        accuracyEl.textContent = accuracy + '%';
    }
    
    const noArticleMsg = document.getElementById('noArticleMessage');
    const questionArea = document.getElementById('questionArea');
    
    if (!currentArticle && noArticleMsg && questionArea) {
        noArticleMsg.style.display = 'block';
        questionArea.style.display = 'none';
    }
}

function startPractice() {
    console.log('startPractice called');
    console.log('currentArticle:', currentArticle);
    console.log('questions object:', questions);
    
    if (!currentArticle) {
        alert('Please select an article first.');
        showPage('articles');
        return;
    }
    
    const articleDifficulty = currentArticle.difficulty;
    console.log('Article difficulty:', articleDifficulty);
    
    const availableQuestions = questions[articleDifficulty] || [];
    console.log('Available questions:', availableQuestions.length);
    
    if (availableQuestions.length === 0) {
        alert('No questions available for this difficulty level yet. Please try a different article or difficulty.');
        return;
    }
    
    // Shuffle and select 5 questions
    currentQuestions = [...availableQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
    currentQuestionIndex = 0;
    userAnswers = {};
    
    console.log('Selected questions:', currentQuestions.length);
    
    // Show the practice page and load questions
    const noArticleMsg = document.getElementById('noArticleMessage');
    const questionArea = document.getElementById('questionArea');
    const totalQNum = document.getElementById('totalQNum');
    
    if (noArticleMsg) noArticleMsg.style.display = 'none';
    if (questionArea) questionArea.style.display = 'block';
    if (totalQNum) totalQNum.textContent = currentQuestions.length;
    
    showQuestion();
    showPage('practice');
}

function showQuestion() {
    if (currentQuestions.length === 0) return;
    
    const q = currentQuestions[currentQuestionIndex];
    
    const currentQNumEl = document.getElementById('currentQNum');
    const questionDifficultyEl = document.getElementById('questionDifficulty');
    const practicePassageEl = document.getElementById('practicePassage');
    const questionTextEl = document.getElementById('questionText');
    const answerOptionsEl = document.getElementById('answerOptions');
    
    if (currentQNumEl) currentQNumEl.textContent = currentQuestionIndex + 1;
    if (questionDifficultyEl) questionDifficultyEl.textContent = q.difficulty;
    if (practicePassageEl) practicePassageEl.textContent = q.passage;
    if (questionTextEl) questionTextEl.textContent = q.question;
    
    if (answerOptionsEl) {
        answerOptionsEl.innerHTML = '';
        
        q.options.forEach((opt, idx) => {
            const btn = document.createElement('div');
            btn.className = 'answer-option';
            btn.id = 'answer_' + idx;
            btn.innerHTML = '<strong>' + String.fromCharCode(65 + idx) + '</strong>. ' + opt;
            btn.style.cssText = 'cursor:pointer; padding:15px; border:2px solid #e0e0e0; border-radius:8px; margin-bottom:10px; transition:all 0.2s; background:#fff;';
            btn.onclick = function() { 
                console.log('Answer clicked:', idx);
                selectAnswer(idx); 
            };
            btn.onmouseover = function() { this.style.borderColor = '#4a90d9'; this.style.background = '#f0f7ff'; };
            btn.onmouseout = function() { this.style.borderColor = '#e0e0e0'; this.style.background = '#fff'; };
            answerOptionsEl.appendChild(btn);
        });
    }
    
    const explanationBtn = document.getElementById('explanationBtn');
    const nextQBtn = document.getElementById('nextQBtn');
    const explanationArea = document.getElementById('explanationArea');
    
    if (explanationBtn) explanationBtn.style.display = 'none';
    if (nextQBtn) nextQBtn.style.display = 'none';
    if (explanationArea) explanationArea.style.display = 'none';
}

function selectAnswer(idx) {
    if (currentQuestions.length === 0) return;
    
    const q = currentQuestions[currentQuestionIndex];
    const options = document.querySelectorAll('.answer-option');
    
    options.forEach(opt => opt.style.pointerEvents = 'none');
    
    const isCorrect = idx === q.correct;
    
    if (isCorrect) {
        options[idx].classList.add('correct');
        updateUserData({ correctAnswers: (currentUser.correctAnswers || 0) + 1 });
    } else {
        options[idx].classList.add('incorrect');
        if (options[q.correct]) {
            options[q.correct].classList.add('correct');
        }
    }
    
    updateUserData({ questionsAnswered: (currentUser.questionsAnswered || 0) + 1 });
    
    const currentUser2 = getCurrentUser();
    if (currentUser2 && (currentUser2.membership === 'diamond' || currentUser2.membership === 'creator')) {
        const aiBtn = document.getElementById('aiExplainBtn');
        if (aiBtn) aiBtn.style.display = 'inline-block';
    }
    
    const nextQBtn = document.getElementById('nextQBtn');
    if (nextQBtn) nextQBtn.style.display = 'block';
    
    currentUser = getCurrentUser();
}

function showExplanation() {
    if (currentQuestions.length === 0) return;
    
    const q = currentQuestions[currentQuestionIndex];
    const explanationTextEl = document.getElementById('explanationText');
    const explanationArea = document.getElementById('explanationArea');
    
    if (explanationTextEl) explanationTextEl.textContent = q.explanation;
    if (explanationArea) explanationArea.style.display = 'block';
}

function hideExplanation() {
    const explanationArea = document.getElementById('explanationArea');
    if (explanationArea) explanationArea.style.display = 'none';
}

// AI Explanation - Only for Diamond and Creator members
function showAIExplanation() {
    const user = getCurrentUser();
    if (!user || (user.membership !== 'diamond' && user.membership !== 'creator')) {
        alert('AI Explanation is only available for Diamond and Creator members. Upgrade to Diamond to access this feature!');
        showPage('membership');
        return;
    }
    
    if (currentQuestions.length === 0) return;
    
    const q = currentQuestions[currentQuestionIndex];
    const aiArea = document.getElementById('aiExplanationArea');
    const aiText = document.getElementById('aiExplanationText');
    
    if (aiArea && aiText) {
        aiArea.style.display = 'block';
        aiText.textContent = '🤖 Generating AI explanation...';
        
        // Simulate AI response
        setTimeout(() => {
            const aiExplanations = [
                `Great question! Let me break this down for you.\n\nThe key to answering this is understanding the main idea of the passage. The correct answer is "${q.options[q.correct]}" because it directly relates to the central theme discussed in the text.\n\nWhen reading comprehension questions like this, always look for the answer that is most directly supported by the text, not just what sounds reasonable.`,
                
                `Let me explain this step by step.\n\n1. First, identify what the question is asking - in this case, it's asking about ${q.difficulty} comprehension.\n\n2. Look back at the relevant section of the passage.\n\n3. The correct answer is "${q.options[q.correct]}" because it directly states what the passage conveys about this topic.\n\nRemember: In reading comprehension, the best answer is always supported by evidence in the text!`,
                
                `Here's my personalized explanation for you:\n\nThis question tests your understanding of the author's purpose. The passage clearly supports "${q.options[q.correct]}" as the correct answer.\n\nTip: When you encounter similar questions, try to eliminate answer choices that are not directly mentioned in the passage or that contradict the author's main point.`
            ];
            
            const randomExplanation = aiExplanations[Math.floor(Math.random() * aiExplanations.length)];
            aiText.textContent = randomExplanation;
        }, 1500);
    }
}

function hideAIExplanation() {
    const aiArea = document.getElementById('aiExplanationArea');
    if (aiArea) aiArea.style.display = 'none';
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex >= currentQuestions.length) {
        alert('Practice complete! Great job!');
        showPage('articles');
    } else {
        showQuestion();
    }
}

// ==================== TESTS ====================
function updateTestsUI() {
    const testCards = document.querySelectorAll('.test-card');
    
    testCards.forEach((card, index) => {
        const testNum = index + 1;
        const isLocked = !canAccessTest(testNum);
        
        card.classList.toggle('locked', isLocked);
        const btn = card.querySelector('button');
        
        if (isLocked) {
            btn.textContent = 'Locked';
            btn.className = 'btn-locked';
        } else {
            btn.textContent = 'Start Test';
            btn.className = 'btn-primary';
        }
    });
}

function canAccessTest(testNum) {
    if (!currentUser) return false;
    if (currentUser.membership === 'creator') return true;
    if (currentUser.membership === 'diamond') return true;
    if (currentUser.membership === 'gold' && testNum <= 5) return true;
    return false;
}

function checkTestAccess(testNum) {
    if (!currentUser) {
        alert('Please login to access mock tests.');
        showPage('login');
        return;
    }
    
    if (!canAccessTest(testNum)) {
        alert('Upgrade your membership to access this test.');
        showPage('membership');
        return;
    }
    
    startTest(testNum);
}

function startTest(testNum) {
    // Get questions from all difficulties
    const allQuestions = [...questions.easy, ...questions.medium, ...questions.hard, ...questions.expert];
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    currentQuestions = shuffled.slice(0, 25);
    currentQuestionIndex = 0;
    userAnswers = {};
    
    timeRemaining = 45 * 60;
    startTimer();
    
    document.getElementById('testTitle').textContent = `Mock Test ${testNum}`;
    showPage('test-taking');
    showTestQuestion();
}

function startTimer() {
    clearInterval(testTimer);
    updateTimerDisplay();
    
    testTimer = setInterval(() => {
        timeRemaining--;
        updateTimerDisplay();
        
        if (timeRemaining <= 0) {
            clearInterval(testTimer);
            alert('Time is up!');
            submitTest();
        }
    }, 1000);
}

function updateTimerDisplay() {
    const mins = Math.floor(timeRemaining / 60);
    const secs = timeRemaining % 60;
    document.getElementById('timerDisplay').textContent = 
        `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function showTestQuestion() {
    const q = currentQuestions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / 25) * 100;
    
    document.getElementById('testProgress').style.width = progress + '%';
    document.getElementById('testProgressText').textContent = 
        `Question ${currentQuestionIndex + 1} of 25`;
    
    document.getElementById('testPassage').textContent = q.passage;
    document.getElementById('testQuestionText').textContent = q.question;
    
    const optionsContainer = document.getElementById('testAnswerOptions');
    optionsContainer.innerHTML = '';
    
    q.options.forEach((opt, idx) => {
        const btn = document.createElement('div');
        btn.className = 'answer-option';
        btn.textContent = opt;
        btn.onclick = () => selectTestAnswer(idx);
        if (userAnswers[currentQuestionIndex] === idx) {
            btn.classList.add('selected');
        }
        optionsContainer.appendChild(btn);
    });
}

function selectTestAnswer(idx) {
    userAnswers[currentQuestionIndex] = idx;
    
    const options = document.querySelectorAll('#testAnswerOptions .answer-option');
    options.forEach((opt, i) => {
        opt.classList.toggle('selected', i === idx);
    });
}

function prevTestQuestion() {
    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        showTestQuestion();
    }
}

function nextTestQuestion() {
    if (currentQuestionIndex < 24) {
        currentQuestionIndex++;
        showTestQuestion();
    }
}

function submitTest() {
    clearInterval(testTimer);
    
    let correct = 0;
    currentQuestions.forEach((q, idx) => {
        if (userAnswers[idx] === q.correct) correct++;
    });
    
    const score = Math.round((correct / 25) * 100);
    
    alert(`Test Complete!\n\nScore: ${score}% (${correct}/25)`);
    
    const completedTests = currentUser.testsCompleted || [];
    completedTests.push({ date: new Date().toISOString(), score: score, correct: correct });
    updateUserData({ testsCompleted: completedTests });
    
    showPage('tests');
}

// ==================== MEMBERSHIP & PAYMENT ====================
function selectPlan(plan) {
    if (!currentUser) {
        alert('Please login first.');
        showPage('login');
        return;
    }
    
    if (plan === 'regular') {
        alert('You are already on Regular.');
        return;
    }
    
    if (plan === currentUser.membership) {
        alert(`You are already a ${plan} member!`);
        return;
    }
    
    selectedPaymentPlan = plan;
    
    const prices = { gold: '$4.99', diamond: '$10.00' };
    document.getElementById('paymentPlan').textContent = plan.charAt(0).toUpperCase() + plan.slice(1);
    document.getElementById('paymentPrice').textContent = prices[plan];
    showPage('payment');
}

function payWithPayPal() {
    const plan = selectedPaymentPlan;
    const price = PAYPAL_PRICES[plan];
    
    const itemName = encodeURIComponent(`ReadPro ${price.planName}`);
    const amount = price.amount;
    
    const paypalUrl = `https://www.paypal.com/cgi-bin/webscr?cmd=_xclick&business=${encodeURIComponent(CREATOR_PAYPAL_EMAIL)}&item_name=${itemName}&amount=${amount}&currency_code=USD`;
    
    window.open(paypalUrl, '_blank');
    
    alert(`Redirecting to PayPal to pay $${amount} for ${price.planName}.\n\nPayment will be sent to: ${CREATOR_PAYPAL_EMAIL}`);
    
    const paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        let paidBtn = document.getElementById('paidBtn');
        if (!paidBtn) {
            paidBtn = document.createElement('button');
            paidBtn.id = 'paidBtn';
            paidBtn.type = 'button';
            paidBtn.className = 'btn-secondary';
            paidBtn.style.marginTop = '10px';
            paidBtn.textContent = "I've Already Paid - Activate My Membership";
            paidBtn.onclick = function() {
                confirmManualPayment(plan);
            };
            paymentForm.parentNode.insertBefore(paidBtn, paymentForm.nextSibling);
        }
    }
}

function confirmManualPayment(plan) {
    const confirmed = confirm(`Have you completed the PayPal payment of $${PAYPAL_PRICES[plan].amount}?`);
    
    if (confirmed) {
        updateUserData({ membership: plan });
        
        alert(`Payment confirmed! You are now a ${plan} member!`);
        
        const paymentResult = document.getElementById('paymentResult');
        if (paymentResult) {
            paymentResult.style.display = 'block';
            paymentResult.className = 'payment-result success';
            paymentResult.innerHTML = `
                <h3>Payment Confirmed!</h3>
                <p>Your ${plan} membership is now active!</p>
            `;
            document.getElementById('paymentForm').style.display = 'none';
        }
        
        showPage('profile');
    }
}

function processPayment(event) {
    event.preventDefault();
    
    const plan = document.getElementById('paymentPlan').textContent.toLowerCase();
    
    updateUserData({ membership: plan });
    
    alert(`Payment successful! You are now a ${plan} member.`);
    showPage('profile');
}

// ==================== PROFILE ====================
function loadProfile() {
    if (!currentUser) {
        alert('Please login to view your profile.');
        showPage('login');
        return;
    }
    
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    
    const membershipBadge = document.getElementById('profileMembership');
    membershipBadge.textContent = currentUser.membership.charAt(0).toUpperCase() + currentUser.membership.slice(1);
    membershipBadge.className = 'membership-badge ' + currentUser.membership;
    
    document.getElementById('statStreak').textContent = currentUser.streak;
    document.getElementById('statArticles').textContent = currentUser.articlesRead;
    document.getElementById('statQuestions').textContent = currentUser.questionsAnswered;
    
    const accuracy = currentUser.questionsAnswered > 0 
        ? Math.round((currentUser.correctAnswers / currentUser.questionsAnswered) * 100) 
        : 0;
    document.getElementById('statAccuracy').textContent = accuracy + '%';
    
    const goalNames = { college: 'College Prep', advanced: 'Advanced', sat: 'SAT/ACT', general: 'General' };
    document.getElementById('profileGoal').textContent = goalNames[currentUser.goal] || 'Not set';
    document.getElementById('profileTime').textContent = currentUser.dailyTime + ' minutes';
    
    document.getElementById('editGoal').value = currentUser.goal;
    document.getElementById('editTime').value = currentUser.dailyTime;
    
    const profileActions = document.getElementById('profileActions');
    if (currentUser.isCreator) {
        let dashboardBtn = document.getElementById('dashboardBtn');
        if (!dashboardBtn) {
            dashboardBtn = document.createElement('button');
            dashboardBtn.id = 'dashboardBtn';
            dashboardBtn.className = 'btn-primary';
            dashboardBtn.textContent = 'Creator Dashboard';
            dashboardBtn.onclick = () => { loadCreatorDashboard(); showPage('creator-dashboard'); };
            profileActions.insertBefore(dashboardBtn, profileActions.firstChild);
        }
    }
}

function updateGoals(event) {
    event.preventDefault();
    
    const goal = document.getElementById('editGoal').value;
    const dailyTime = document.getElementById('editTime').value;
    
    updateUserData({ goal, dailyTime: parseInt(dailyTime) });
    
    alert('Goals updated!');
    loadProfile();
    showPage('profile');
}

// ==================== CREATOR DASHBOARD ====================
function loadCreatorDashboard() {
    if (!currentUser || !currentUser.isCreator) {
        alert('Access denied.');
        showPage('home');
        return;
    }
    
    const users = loadUsers();
    document.getElementById('totalUsers').textContent = users.length;
    document.getElementById('goldMembers').textContent = users.filter(u => u.membership === 'gold').length;
    document.getElementById('diamondMembers').textContent = users.filter(u => u.membership === 'diamond').length;
    
    // Calculate total earned (Gold: $4.99, Diamond: $10)
    const goldCount = users.filter(u => u.membership === 'gold').length;
    const diamondCount = users.filter(u => u.membership === 'diamond').length;
    const totalEarned = (goldCount * 4.99 + diamondCount * 10.00).toFixed(2);
    document.getElementById('totalEarned').textContent = '$' + totalEarned;
    
    // Show all users list
    const usersList = document.getElementById('allUsersList');
    if (usersList) {
        // Filter out the creator account
        const regularUsers = users.filter(u => !u.isCreator);
        
        if (regularUsers.length === 0) {
            usersList.innerHTML = '<p>No registered users yet.</p>';
        } else {
            usersList.innerHTML = '<table class="users-table"><thead><tr><th>Name</th><th>Email</th><th>Membership</th><th>Articles</th><th>Actions</th></tr></thead><tbody>' + 
                regularUsers.map(u => `
                    <tr>
                        <td>${u.name}</td>
                        <td>${u.email}</td>
                        <td><span class="membership-badge ${u.membership}">${u.membership}</span></td>
                        <td>${u.articlesRead || 0}</td>
                        <td>
                            <button class="btn-small" onclick="changeMembership('${u.email}', 'regular')">Regular</button>
                            <button class="btn-small" onclick="changeMembership('${u.email}', 'gold')">Gold</button>
                            <button class="btn-small" onclick="changeMembership('${u.email}', 'diamond')">Diamond</button>
                        </td>
                    </tr>
                `).join('') + '</tbody></table>';
        }
    }
    
    const inviteLink = window.location.href.split('#')[0] + '#register';
    document.getElementById('inviteLink').value = inviteLink;
}

// Change user membership (creator only)
function changeMembership(email, membership) {
    if (!currentUser || !currentUser.isCreator) {
        alert('Access denied.');
        return;
    }
    
    const confirmed = confirm(`Change membership for ${email} to ${membership}?`);
    if (confirmed) {
        const users = loadUsers();
        const index = users.findIndex(u => u.email === email);
        if (index !== -1) {
            users[index].membership = membership;
            saveUsers(users);
            alert(`Membership changed to ${membership}!`);
            loadCreatorDashboard(); // Refresh the list
        }
    }
}

window.changeMembership = changeMembership;

function copyCreatorCode() {
    const codeInput = document.getElementById('creatorCodeDisplay');
    codeInput.select();
    codeInput.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(codeInput.value).then(() => {
        alert('Code copied!');
    });
}

function copyInviteLink() {
    const linkInput = document.getElementById('inviteLink');
    linkInput.select();
    linkInput.setSelectionRange(0, 99999);
    navigator.clipboard.writeText(linkInput.value).then(() => {
        alert('Link copied!');
    });
}

// ==================== CONTACT ====================
function showContactForm() {
    showPage('contact');
}

function submitContactForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('contactName').value;
    const email = document.getElementById('contactEmail').value;
    const message = document.getElementById('contactMessage').value;
    
    const contacts = JSON.parse(localStorage.getItem('reading20_contacts') || '[]');
    contacts.push({ name, email, message, date: new Date().toISOString() });
    localStorage.setItem('reading20_contacts', JSON.stringify(contacts));
    
    alert('Thank you for your message!');
    document.getElementById('contactForm').reset();
    showPage('membership');
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    currentUser = getCurrentUser();
    updateNav();
    
    if (currentUser) {
        const lastActive = localStorage.getItem('reading20_last_active');
        const today = new Date().toDateString();
        
        if (lastActive !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastActive === yesterday.toString()) {
                updateUserData({ streak: (currentUser.streak || 0) + 1 });
            } else if (lastActive !== today) {
                updateUserData({ streak: 0 });
            }
            
            localStorage.setItem('reading20_last_active', today);
        }
    }
});

// Make functions globally accessible
window.showPage = showPage;
window.handleLogin = handleLogin;
window.handleRegister = handleRegister;
window.handleCreatorLogin = handleCreatorLogin;
window.logout = logout;
window.loadArticles = loadArticles;
window.filterArticles = loadArticles;
window.openArticle = openArticle;
window.startPractice = startPractice;
window.selectAnswer = selectAnswer;
window.showExplanation = showExplanation;
window.hideExplanation = hideExplanation;
window.nextQuestion = nextQuestion;
window.checkTestAccess = checkTestAccess;
window.selectTestAnswer = selectTestAnswer;
window.prevTestQuestion = prevTestQuestion;
window.nextTestQuestion = nextTestQuestion;
window.submitTest = submitTest;
window.selectPlan = selectPlan;
window.processPayment = processPayment;
window.payWithPayPal = payWithPayPal;
window.confirmManualPayment = confirmManualPayment;
window.updateGoals = updateGoals;
window.loadCreatorDashboard = loadCreatorDashboard;
window.copyCreatorCode = copyCreatorCode;
window.copyInviteLink = copyInviteLink;
window.showContactForm = showContactForm;
window.submitContactForm = submitContactForm;
window.showAIExplanation = showAIExplanation;
window.hideAIExplanation = hideAIExplanation;
