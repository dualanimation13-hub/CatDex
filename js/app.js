document.addEventListener('DOMContentLoaded', () => {
    const photoBtn = document.getElementById('photo-btn');
    const loadingIndicator = document.getElementById('loading-indicator');
    const cardsContainer = document.getElementById('cards-container');
    const emptyState = document.getElementById('empty-state');
    const cameraPreview = document.getElementById('camera-preview');
    const cameraText = document.getElementById('camera-text');

    // Mock data for cat generation
    const mockCats = [
        { name: "Shadow", hp: 120, attack: 45, defense: 30, type: "Dark", image: "https://placecats.com/200/200" },
        { name: "Luna", hp: 90, attack: 55, defense: 20, type: "Fairy", image: "https://placecats.com/neo/201/201" },
        { name: "Oliver", hp: 110, attack: 40, defense: 50, type: "Normal", image: "https://placecats.com/millie/202/202" },
        { name: "Leo", hp: 130, attack: 60, defense: 40, type: "Fighting", image: "https://placecats.com/louie/203/203" }
    ];

    let collection = [];

    photoBtn.addEventListener('click', () => {
        // Simulate taking a photo and AI processing
        takePhotoSim();
    });

    function takePhotoSim() {
        // UI updates for loading state
        photoBtn.disabled = true;
        photoBtn.textContent = "Processing...";
        loadingIndicator.style.display = "block";
        cameraText.style.display = "none";

        // Show a random placeholder image in the camera view
        const cats = ['neo', 'millie', 'louie', 'popcorn', 'bella'];
        const randomCat = cats[Math.floor(Math.random() * cats.length)];
        cameraPreview.src = `https://placecats.com/${randomCat}/400/300`;
        cameraPreview.style.display = "block";

        // Simulate network/AI delay (2 seconds)
        setTimeout(() => {
            generateCatCard();

            // Reset UI
            photoBtn.disabled = false;
            photoBtn.textContent = "Take Photo!";
            loadingIndicator.style.display = "none";

            // Reset camera view after a short delay
            setTimeout(() => {
                cameraPreview.style.display = "none";
                cameraText.style.display = "block";
            }, 2000);

        }, 2000);
    }

    function generateCatCard() {
        // Pick a random mock cat
        const randomCat = mockCats[Math.floor(Math.random() * mockCats.length)];

        // Create a unique instance for the collection
        const newCat = {
            ...randomCat,
            id: Date.now(),
            cp: Math.floor(Math.random() * 500) + 100 // Combat Power
        };

        collection.push(newCat);
        renderCollection();
    }

    function renderCollection() {
        if (collection.length === 0) {
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';
        cardsContainer.innerHTML = ''; // Clear current

        // Render from newest to oldest
        const reversedCollection = [...collection].reverse();

        reversedCollection.forEach(cat => {
            const cardEl = document.createElement('div');
            cardEl.className = 'cat-card';

            cardEl.innerHTML = `
                <div class="card-header">
                    <span class="cat-name">${cat.name}</span>
                    <span class="hp">HP ${cat.hp}</span>
                </div>
                <div class="card-image">
                    <img src="${cat.image}" alt="${cat.name}">
                </div>
                <div class="card-stats">
                    <div class="stat-row">
                        <span>CP</span>
                        <strong>${cat.cp}</strong>
                    </div>
                    <div class="stat-row">
                        <span>Type</span>
                        <span>${cat.type}</span>
                    </div>
                    <div class="stat-row">
                        <span>ATK / DEF</span>
                        <span>${cat.attack} / ${cat.defense}</span>
                    </div>
                </div>
            `;

            cardsContainer.appendChild(cardEl);
        });
    }
});
