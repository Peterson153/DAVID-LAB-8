document.addEventListener('DOMContentLoaded', () => {
    // 1. Image Update Logic
    const updateBtn = document.getElementById('updateImageBtn');
    const urlInput = document.getElementById('imageUrlInput');
    const previewImg = document.getElementById('profilePreview');

    if (updateBtn) {
        updateBtn.addEventListener('click', () => {
            const newUrl = urlInput.value;
            if (newUrl.trim() !== "") {
                previewImg.src = newUrl;
                // Optional: Store in local storage to persist across pages
                localStorage.setItem('userAvatar', newUrl);
                alert("Avatar Updated!");
            } else {
                alert("Please enter a valid URL.");
            }
        });
    }

    // 2. Form Validation (Requirement 7)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('contactEmail').value;
            
            if (!email.includes('@')) {
                alert("Invalid Email Address!");
            } else {
                alert("Transmission Sent Successfully!");
                contactForm.reset();
            }
        });
    }

    // 3. Persistent Avatar (Apply to all pages if image exists)
    const savedAvatar = localStorage.getItem('userAvatar');
    const heroImg = document.querySelector('.hero-img img');
    if (savedAvatar && heroImg) {
        heroImg.src = savedAvatar;
    }
});