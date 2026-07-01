// ===== FEATURE 1: LOOP-RENDERED PORTFOLIO =====
const artworks = [
    { name: "African Woman", image: "images/africanwoman.jpg", medium: "Customized to client's theme" },
    { name: "MufasA Front Mural", image: "images/mufasafrontmural.jpg", medium: "Canvas art" },
    { name: "MustanG", image: "images/mustang.jpg", medium: "Canvas art" },
    { name: "Queen of the Jungle", image: "images/queenofthejungle.jpg", medium: "Acrylic on canvas" },
    { name: "The Senses", image: "images/thesenses.jpg", medium: "3 panel art on canvas done using acrylics" },
    { name: "LakesidE", image: "images/lakeside.jpg", medium: "Canvas art" }
];

const galleryGrid = document.getElementById('galleryGrid');

artworks.forEach(function(artwork) {
    const card = document.createElement('article');
    card.classList.add('card');

    card.innerHTML = `
        <h4>${artwork.name}</h4>
        <img src="${artwork.image}" alt="${artwork.name}">
        <p>${artwork.medium}</p>
    `;

    galleryGrid.appendChild(card);
});
// FEATURE 2: ADD & REMOVE WISHLIST 
const wishlistBtn = document.getElementById('wishlistBtn');
const wishlistInput = document.getElementById('wishlistInput');
const wishlistItems = document.getElementById('wishlistItems');

wishlistBtn.addEventListener('click', function() {
    const itemText = wishlistInput.value.trim();

    if (itemText === '') return;

    const li = document.createElement('li');
    li.textContent = itemText;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', function() {
        li.remove();
    });

    li.appendChild(removeBtn);
    wishlistItems.appendChild(li);

    wishlistInput.value = '';
});

// FEATURE 3: FORM HANDLING WITH VALIDATION
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

contactForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const name = document.getElementById('userName').value.trim();
    const email = document.getElementById('userEmail').value.trim();
    const message = document.getElementById('userMessage').value.trim();

    if (name === '' || email === '' || message === '') {
        formFeedback.textContent = 'Please fill in all fields before submitting.';
        formFeedback.style.color = '#f10909';
    } else {
        formFeedback.textContent = ' Thank you ' + name + '! We will be in touch soon.';
        formFeedback.style.color = '#fff8f2';
    }
});

//  FEATURE 4: LOCALSTORAGE THEME TOGGLE 
const themeToggle = document.getElementById('themeToggle');

// check if user had a saved theme from before
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.textContent = 'Dark Mode';
}

themeToggle.addEventListener('click', function() {
    document.body.classList.toggle('light-mode');

    if (document.body.classList.contains('light-mode')) {
        localStorage.setItem('theme', 'light');
        themeToggle.textContent = 'Dark Mode';
    } else {
        localStorage.setItem('theme', 'dark');
        themeToggle.textContent = 'Light Mode';
    }
});
// ===== FEATURE 5: BANNER CLICK REVEAL =====
const bannerImg = document.getElementById('bannerImg');
const bannerCaption = document.getElementById('bannerCaption');

bannerImg.addEventListener('click', function() {
    bannerCaption.classList.toggle('visible');
});