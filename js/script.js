$(document).ready(function() {
    $('#registrationForm').on('submit', function(event) {
        // Prevent the form from submitting the traditional way
        event.preventDefault();

        let isValid = true;

        // Clear previous error messages
        $('.error-message').remove();

        // --- Validation Logic ---

        // 1. First Name Validation (Not empty)
        const firstName = $('#firstName').val().trim();
        if (firstName === '') {
            $('#firstName').after('<div class="error-message">First Name is required.</div>');
            isValid = false;
        }

        // 2. Last Name Validation (Not empty)
        const lastName = $('#lastName').val().trim();
        if (lastName === '') {
            $('#lastName').after('<div class="error-message">Last Name is required.</div>');
            isValid = false;
        }

        // 3. Email Validation (Not empty and valid format)
        const email = $('#email').val().trim();
        const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (email === '') {
            $('#email').after('<div class="error-message">Email is required.</div>');
            isValid = false;
        } else if (!emailPattern.test(email)) {
            $('#email').after('<div class="error-message">Please enter a valid email address.</div>');
            isValid = false;
        }

        // 4. Date of Birth Validation (Not empty)
        const dob = $('#dob').val();
        if (dob === '') {
            $('#dob').after('<div class="error-message">Date of Birth is required.</div>');
            isValid = false;
        }

        // Show all error messages at once
        $('.error-message').show();

        // If all fields are valid, show a success message
        if (isValid) {
            alert('Registration Successful!');
            // You could also submit the form via AJAX here
            // e.g., $.post('your-server-url', $(this).serialize());
            $('#registrationForm')[0].reset(); // Clear the form
        }
    });
});