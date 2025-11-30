// Dohvaćamo elemente iz HTML-a
const cubeContainer = document.getElementById('cube-container');
const cube = document.getElementById('cube');
const initialText = document.getElementById('initial-text');
const revealedMessage = document.getElementById('revealed-message');
const appContainer = document.getElementById('app-container');
const closeButton = document.getElementById('close-button');

let isProcessing = false; // Koristimo ovu varijablu za kontrolu stanja

// Funkcija koja se aktivira klikom na kocku
function handleCubeClick() {
    // Spriječavamo višestruki klik ako je već u procesu
    if (isProcessing) {
        return;
    }
    isProcessing = true; // Označavamo da je obrada započela

    // 1. Skriva se početni tekst (glatko)
    initialText.style.opacity = '0';

    // 2. Dodaje se CSS klasa koja pokreće rotaciju (5 sekundi)
    cube.classList.add('spinning');
    
    // 3. Postavljamo timeout da čekamo točno 5 sekundi (5000 milisekundi)
    const rotationDuration = 5000; 

    setTimeout(() => {
        
        // --- KOCKA SE OTVARA (Poruka se prikazuje) ---
        
        // Sakrij kocku i početni tekst (ako već nije)
        cubeContainer.classList.add('hidden');
        initialText.classList.add('hidden'); 
        
        // Prikaži tajnu poruku
        revealedMessage.classList.remove('hidden'); // Ovdje se uklanja display: none
        // Dajemo kratku pauzu da se DOM stigne renderirati, pa dodajemo "visible"
        setTimeout(() => {
            revealedMessage.classList.add('visible'); // Ovdje se postavlja opacity: 1
        }, 50);

    }, rotationDuration);
}

// Funkcija za simulaciju "brisanja" datoteke
function handleClose() {
    // Skrivanje poruke
    revealedMessage.classList.remove('visible');
    
    // Dodajemo tranziciju na body da simuliramo nestanak cijele aplikacije
    document.body.style.transition = 'opacity 1s ease-out';
    document.body.style.opacity = '0';
    
    // Potpuno brisanje i bijela pozadina nakon nestanka
    setTimeout(() => {
        document.body.innerHTML = ''; 
        document.body.style.backgroundColor = 'white'; 
        document.body.style.opacity = '1'; // Resetiramo opacity (iako je sadržaj prazan)
    }, 1000); 
}

// Dodavanje osluškivača događaja
cubeContainer.addEventListener('click', handleCubeClick);
closeButton.addEventListener('click', handleClose);