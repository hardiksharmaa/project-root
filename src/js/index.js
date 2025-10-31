let allCars = [];

document.addEventListener('DOMContentLoaded', () => {
    
    initializeMobileMenu('mobile-menu-button', 'mobile-menu');

    fetchCarData().then(cars => {
        allCars = cars; 
        renderCarGrid(allCars, 'car-grid'); 
    });

    fetchTestimonialData().then(testimonials => {
        renderTestimonials(testimonials, 'testimonial-grid');
    });

    fetchFaqData().then(faq => {
        renderFaqAccordion(faq, 'faq-accordion');
    });

    const searchButton = document.getElementById('search-button');
    const locationInput = document.getElementById('location');
    const carNameInput = document.getElementById('car-name');

    searchButton.addEventListener('click', () => {
        
        const locationSearchTerm = locationInput.value.toLowerCase();
        const carNameSearchTerm = carNameInput.value.toLowerCase();

        const filteredCars = allCars.filter(car => {
            const locationMatch = car.location.toLowerCase().includes(locationSearchTerm);
            const nameMatch = car.name.toLowerCase().includes(carNameSearchTerm);
            return locationMatch && nameMatch;
        });

        renderCarGrid(filteredCars, 'car-grid');
    });

    
    const carGrid = document.getElementById('car-grid');
    
    carGrid.addEventListener('click', (event) => {
        const likeButton = event.target.closest('.like-button');

        if (likeButton) {
            event.preventDefault(); 
            const icon = likeButton.querySelector('img');
            const isLiked = icon.src.includes('solid/heart.svg');

            if (isLiked) {
                icon.src = 'https://unpkg.com/heroicons@2.1.3/24/outline/heart.svg';
                icon.classList.remove('text-red-500'); 
                icon.classList.add('text-gray-700');
            } else {
                icon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/heart.svg';
                icon.classList.add('text-red-500'); 
                icon.classList.remove('text-gray-700');
            }
        }
    });


    const contactLink = document.getElementById('contact-us-link');
    const formContainer = document.getElementById('contact-form-container');
    const contactForm = document.getElementById('contact-form');
    const thanksMessage = document.getElementById('thanks-message');
    const contactNameInput = document.getElementById('contact-name');

    contactLink.addEventListener('click', (event) => {
        event.preventDefault(); 
        formContainer.classList.toggle('hidden');

        if (!formContainer.classList.contains('hidden')) {
            contactForm.classList.remove('hidden');
            thanksMessage.classList.add('hidden');
            contactForm.reset();
        }
    });

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
        
        const name = contactNameInput.value;
        
        thanksMessage.textContent = `Thanks, ${name}! We'll get back to you soon.`;

        contactForm.classList.add('hidden');
        thanksMessage.classList.remove('hidden');
    });

});