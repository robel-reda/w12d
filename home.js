// Helper function to read a specific cookie by name
function getCookie(name) {
    const cookies = document.cookie.split('; ');
    for (let cookie of cookies) {
        const [cookieName, cookieValue] = cookie.split('=');
        if (cookieName === name) {
            return cookieValue;
        }
    }
    return null;
}

const token = getCookie('token');
const userEmail = getCookie('userEmail');

const loggedInView = document.getElementById('logged-in-view');
const loggedOutView = document.getElementById('logged-out-view');

if (token) {
    // User is logged in
    loggedInView.style.display = 'block';
    document.getElementById('welcome-message').textContent = `Welcome, ${userEmail || 'User'}!`;

    // Fetch colors from the API
    fetch('https://reqres.in/api/unknown', {
        headers: {
            'x-api-key': 'reqres-free-v1'
        }
    })
    .then(response => response.json())
    .then(result => {
        const colorsContainer = document.getElementById('colors-container');
        
        result.data.forEach(item => {
            // Create card elements
            const card = document.createElement('div');
            card.className = 'color-card';

            const name = document.createElement('h3');
            name.textContent = item.name;

            const year = document.createElement('p');
            year.textContent = `Created: ${item.year}`;

            const colorBox = document.createElement('div');
            colorBox.className = 'color-box';
            colorBox.style.backgroundColor = item.color;

            // Assemble card
            card.appendChild(name);
            card.appendChild(year);
            card.appendChild(colorBox);
            colorsContainer.appendChild(card);
        });
    })
    .catch(error => console.error('Error fetching colors:', error));

    // BONUS: Logout button deletes cookies and redirects to login
    document.getElementById('logout-btn').addEventListener('click', () => {
        document.cookie = 'token=; path=/; max-age=0';
        document.cookie = 'userEmail=; path=/; max-age=0';
        window.location.href = 'index.html';
    });

} else {
    // User is NOT logged in
    loggedOutView.style.display = 'block';
    
    document.getElementById('back-to-login-btn').addEventListener('click', () => {
        window.location.href = 'index.html';
    });
}
const colorBox = document.createElement('div');
colorBox.className = 'color-box';
colorBox.style.backgroundColor = item.color;

// Add hex code text that appears on hover
const hexText = document.createElement('span');
hexText.className = 'hex-overlay';
hexText.textContent = item.color;
colorBox.appendChild(hexText);
