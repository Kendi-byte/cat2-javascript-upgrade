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
