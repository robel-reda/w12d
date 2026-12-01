document.getElementById('login-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMessage = document.getElementById('error-message');

    errorMessage.textContent = 'Logging in...';

    try {
        const response = await fetch('https://reqres.in/api/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            document.cookie = `token=${data.token}; path=/; max-age=3600`;
            document.cookie = `userEmail=${email}; path=/; max-age=3600`;

            window.location.href = 'home.html';
        } else {
            errorMessage.textContent = 'Invalid login: ' + (data.error || 'Please check your credentials.');
        }

    } catch (error) {
        console.error('Login error:', error);
        errorMessage.textContent = 'Unable to connect to the login server.';
    }
});