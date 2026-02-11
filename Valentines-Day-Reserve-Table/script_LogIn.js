// DOM Elements
const magicWordInput = document.getElementById('magic-word-input');
const magicWordButton = document.getElementById('magic-word-button');
const loveNoteTextarea = document.getElementById('love-note');
const saveLoveNoteButton = document.getElementById('save-love-note');
const newQuoteButton = document.getElementById('new-quote');
const quoteText = document.querySelector('.quote-text');
const quoteAuthor = document.querySelector('.quote-author');
const addMemoryButton = document.getElementById('add-memory-btn');
const memoryTitleInput = document.getElementById('memory-title');
const memoryGallery = document.querySelector('.memory-gallery');
const growFlowerButton = document.getElementById('grow-flower');
const changeColorButton = document.getElementById('change-color');
const flower = document.getElementById('main-flower');
const surpriseBox = document.getElementById('surprise-box');
const surpriseMessage = document.getElementById('surprise-message');
const resetSurpriseButton = document.getElementById('reset-surprise');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');

// Magic word
const MAGIC_WORD = "love";

// Love quotes array
const loveQuotes = [
    { text: "Love is composed of a single soul inhabiting two bodies.", author: "Aristotle" },
    { text: "The best thing to hold onto in life is each other.", author: "Audrey Hepburn" },
    { text: "I have decided to stick with love. Hate is too great a burden to bear.", author: "Martin Luther King Jr." },
    { text: "Love isn't something you find. Love is something that finds you.", author: "Loretta Young" },
    { text: "To love and be loved is to feel the sun from both sides.", author: "David Viscott" },
    { text: "We are most alive when we are in love.", author: "John Updike" },
    { text: "Love is when the other person's happiness is more important than your own.", author: "H. Jackson Brown Jr." },
    { text: "The giving of love is an education in itself.", author: "Eleanor Roosevelt" },
    { text: "Love is a friendship set to music.", author: "Joseph Campbell" },
    { text: "Where there is love there is life.", author: "Mahatma Gandhi" }
];

// Flower colors
const flowerColors = ['#8a2be2', '#ff9ff3', '#d4a5ff', '#9b30ff', '#ab5bff', '#ff6bc9'];

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in footer
    document.querySelector('.footer p:last-child').innerHTML = `&copy; ${new Date().getFullYear()} May Love Day - Celebrate love every day`;
    
    // Initialize first quote
    displayRandomQuote();
    
    // Set up event listeners
    setupEventListeners();
    
    // Check for saved love note
    const savedNote = localStorage.getItem('mayLoveDayNote');
    if (savedNote) {
        loveNoteTextarea.value = savedNote;
    }
});

// Set up all event listeners
function setupEventListeners() {
    // Magic word button
    magicWordButton.addEventListener('click', checkMagicWord);
    magicWordInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') checkMagicWord();
    });
    
    // Save love note
    saveLoveNoteButton.addEventListener('click', saveLoveNote);
    
    // New quote button
    newQuoteButton.addEventListener('click', displayRandomQuote);
    
    // Add memory button
    addMemoryButton.addEventListener('click', addNewMemory);
    
    // Flower buttons
    growFlowerButton.addEventListener('click', growFlower);
    changeColorButton.addEventListener('click', changeFlowerColor);
    
    // Surprise box
    surpriseBox.addEventListener('click', openSurprise);
    resetSurpriseButton.addEventListener('click', resetSurprise);
    
    // Navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            
            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Scroll to section
            document.getElementById(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Highlight nav link on scroll
    window.addEventListener('scroll', highlightNavLink);
}

// Check magic word
function checkMagicWord() {
    const userInput = magicWordInput.value.trim().toLowerCase();
    
    if (userInput === MAGIC_WORD) {
        magicWordInput.value = '';
        magicWordInput.placeholder = "You got it! 💜";
        createConfetti();
        showNotification("Correct! Love is the magic word! 💖");
        
        // Highlight Love Zone section
        document.querySelector('a[href="#love-zone"]').click();
    } else {
        magicWordInput.value = '';
        magicWordInput.placeholder = "Try again...";
        showNotification("That's not quite right. Think about what opens hearts...", true);
    }
}

// Save love note to localStorage
function saveLoveNote() {
    const note = loveNoteTextarea.value.trim();
    if (note) {
        localStorage.setItem('mayLoveDayNote', note);
        showNotification("Love note saved successfully! 💌");
        
        // Animate the save button
        saveLoveNoteButton.innerHTML = '<i class="fas fa-check"></i> Saved!';
        setTimeout(() => {
            saveLoveNoteButton.innerHTML = '<i class="fas fa-save"></i> Save Love Note';
        }, 2000);
    } else {
        showNotification("Please write something in your love note first!", true);
    }
}

// Display random love quote
function displayRandomQuote() {
    const randomIndex = Math.floor(Math.random() * loveQuotes.length);
    const quote = loveQuotes[randomIndex];
    
    // Fade out effect
    quoteText.style.opacity = '0';
    quoteAuthor.style.opacity = '0';
    
    setTimeout(() => {
        quoteText.textContent = `"${quote.text}"`;
        quoteAuthor.textContent = `- ${quote.author}`;
        
        // Fade in effect
        quoteText.style.opacity = '1';
        quoteAuthor.style.opacity = '1';
    }, 300);
}

// Add new memory to gallery
function addNewMemory() {
    const title = memoryTitleInput.value.trim();
    if (!title) {
        showNotification("Please enter a memory title first!", true);
        return;
    }
    
    // Create new memory item
    const memoryItem = document.createElement('div');
    memoryItem.className = 'memory-item';
    
    // Random gradient for memory image
    const gradients = [
        'linear-gradient(45deg, #ff9ff3, #8a2be2)',
        'linear-gradient(45deg, #ffccf9, #d4a5ff)',
        'linear-gradient(45deg, #8a2be2, #4a1b6d)',
        'linear-gradient(45deg, #d4a5ff, #ff9ff3)',
        'linear-gradient(45deg, #9b30ff, #ab5bff)',
        'linear-gradient(45deg, #ff6bc9, #ff9ff3)'
    ];
    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    
    memoryItem.innerHTML = `
        <div class="memory-img" style="background: ${randomGradient};"></div>
        <p>${title}</p>
    `;
    
    // Add to gallery
    memoryGallery.appendChild(memoryItem);
    
    // Clear input
    memoryTitleInput.value = '';
    
    // Show notification
    showNotification("Memory added successfully! 📸");
    
    // Add click effect
    memoryItem.style.transform = 'scale(0.8)';
    setTimeout(() => {
        memoryItem.style.transform = 'scale(1)';
    }, 300);
}

// Grow the flower
function growFlower() {
    const currentScale = flower.style.transform ? parseFloat(flower.style.transform.match(/scale\(([^)]+)\)/)[1]) : 1;
    const newScale = currentScale * 1.2;
    
    flower.style.transform = `scale(${newScale})`;
    
    // Change button text temporarily
    growFlowerButton.innerHTML = `<i class="fas fa-expand-alt"></i> Growing...`;
    setTimeout(() => {
        growFlowerButton.innerHTML = `<i class="fas fa-expand-alt"></i> Grow Flower`;
    }, 1000);
}

// Change flower color
function changeFlowerColor() {
    const petals = document.querySelectorAll('.petal');
    const randomColor = flowerColors[Math.floor(Math.random() * flowerColors.length)];
    
    petals.forEach(petal => {
        petal.style.backgroundColor = randomColor;
    });
    
    // Change button text temporarily
    changeColorButton.innerHTML = `<i class="fas fa-palette"></i> Changed!`;
    setTimeout(() => {
        changeColorButton.innerHTML = `<i class="fas fa-palette"></i> Change Color`;
    }, 1000);
}

// Open surprise box
function openSurprise() {
    if (surpriseBox.classList.contains('closed')) {
        // Open the box
        surpriseBox.classList.remove('closed');
        surpriseBox.style.transform = 'scale(1.1) rotate(5deg)';
        
        // Lift the lid
        document.querySelector('.box-lid').style.transform = 'rotate(-45deg) translateY(-50px)';
        
        // Show message after delay
        setTimeout(() => {
            surpriseMessage.classList.add('show');
            createConfetti();
            showNotification("Surprise! You are loved! 💝");
        }, 800);
        
        // Hide "click to open" text
        document.querySelector('.box-body p').style.opacity = '0';
    }
}

// Reset surprise
function resetSurprise() {
    surpriseBox.classList.add('closed');
    surpriseBox.style.transform = 'scale(1)';
    document.querySelector('.box-lid').style.transform = 'rotate(0deg) translateY(0)';
    surpriseMessage.classList.remove('show');
    document.querySelector('.box-body p').style.opacity = '1';
}

// Highlight navigation link based on scroll position
function highlightNavLink() {
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop && window.pageYOffset < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === currentSection) {
            link.classList.add('active');
        }
    });
}

// Create confetti effect
function createConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    const colors = ['#ff9ff3', '#d4a5ff', '#8a2be2', '#ffccf9', '#9b30ff'];
    
    // Clear previous confetti
    confettiContainer.innerHTML = '';
    
    // Create new confetti pieces
    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'absolute';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-20px';
        confetti.style.opacity = '0.8';
        
        // Animation
        const animationDuration = 2 + Math.random() * 3;
        const animationDelay = Math.random() * 2;
        
        confetti.style.animation = `fall ${animationDuration}s ease-in ${animationDelay}s forwards`;
        
        confettiContainer.appendChild(confetti);
        
        // Remove confetti after animation
        setTimeout(() => {
            confetti.remove();
        }, (animationDuration + animationDelay) * 1000);
    }
}

// Show notification
function showNotification(message, isError = false) {
    // Remove existing notification
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create new notification
    const notification = document.createElement('div');
    notification.className = `notification ${isError ? 'error' : 'success'}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${isError ? 'rgba(255, 87, 87, 0.9)' : 'rgba(138, 43, 226, 0.9)'};
        color: white;
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 500;
        transform: translateX(150%);
        transition: transform 0.5s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            notification.remove();
        }, 500);
    }, 3000);
}