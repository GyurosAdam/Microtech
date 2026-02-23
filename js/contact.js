/* =========================================================
   WinterCorp — contact.js
   Handles contact form validation, submission, and toast
   ========================================================= */
(function () {
    'use strict';

    const form = document.getElementById('contactForm');
    if (!form) return;

    const toast = document.getElementById('toast');

    function showToast(msg, type = 'success') {
        toast.querySelector('.toast-message').textContent = msg;
        toast.className = 'toast ' + type;
        toast.querySelector('.toast-icon').textContent = type === 'success' ? '✅' : '❌';
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 5000);
    }

    function validateField(input) {
        const errEl = input.closest('.form-group')?.querySelector('.form-error');
        let valid = true;
        let msg = '';

        if (!input.value.trim()) {
            valid = false;
            msg = 'This field is required.';
        } else if (input.type === 'email') {
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRe.test(input.value.trim())) {
                valid = false;
                msg = 'Please enter a valid email address.';
            }
        } else if (input.id === 'name' && input.value.trim().length < 2) {
            valid = false;
            msg = 'Name must be at least 2 characters.';
        } else if (input.id === 'message' && input.value.trim().length < 10) {
            valid = false;
            msg = 'Message must be at least 10 characters.';
        }

        if (!valid) {
            input.classList.add('error');
            if (errEl) { errEl.textContent = msg; errEl.classList.add('show'); }
        } else {
            input.classList.remove('error');
            if (errEl) errEl.classList.remove('show');
        }
        return valid;
    }

    // Live validation on blur
    form.querySelectorAll('input, textarea').forEach(field => {
        field.addEventListener('blur', () => validateField(field));
        field.addEventListener('input', () => {
            if (field.classList.contains('error')) validateField(field);
        });
    });

    form.addEventListener('submit', e => {
        e.preventDefault();
        const fields = form.querySelectorAll('input:not([type=hidden]), textarea');
        let allValid = true;
        fields.forEach(f => { if (!validateField(f)) allValid = false; });

        if (!allValid) {
            showToast('Please fix the errors before submitting.', 'error');
            return;
        }

        // Gather data
        const data = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim(),
        };

        // Save to localStorage
        const existing = JSON.parse(localStorage.getItem('wc_submissions') || '[]');
        existing.push(data);
        localStorage.setItem('wc_submissions', JSON.stringify(existing));

        // Reset form
        form.reset();
        fields.forEach(f => f.classList.remove('error'));
        form.querySelectorAll('.form-error').forEach(el => el.classList.remove('show'));

        showToast('Thank you! Your message has been sent. We\'ll be in touch soon.', 'success');
    });

})();
