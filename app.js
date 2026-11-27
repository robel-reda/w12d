document.getElementById('login-form').addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevents the page from refreshing on submit

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('error-message');

    // Clear previous errors
    errorMessage.textContent = '';

    try {
        const response = await fetch('https://reqres.in', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': 'reqres-free-v1' 
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (response.ok) {
            // Save the token and email in cookies
            document.cookie = `token=${data.token}; path=/; max-age=3600`;
            document.cookie = `userEmail=${email}; path=/; max-age=3600`;
            
            // Redirect to home.html
            window.location.href = 'home.html';
        } else {
            // Show invalid login message
            errorMessage.textContent = `Invalid login: ${data.error || 'Please check your credentials.'}`;
        }
    } catch (error) {
        errorMessage.textContent = 'Network error. Please try again later.';
    }
});
