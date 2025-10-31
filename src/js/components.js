function initializeMobileMenu(buttonId, menuId) {
    const menuButton = document.getElementById(buttonId);
    const mobileMenu = document.getElementById(menuId);
    
    const menuIcon = menuButton ? menuButton.querySelector('img') : null;

    if (menuButton && mobileMenu && menuIcon) {
        menuButton.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');

            if (mobileMenu.classList.contains('hidden')) {
                menuIcon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/bars-3.svg';
            } else {
                menuIcon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/x-mark.svg';
                
                if (mobileMenu.querySelector('ul').innerHTML.trim() === "") {
                    populateMobileMenu();
                }
            }
        });
    } else {
        console.warn("Mobile menu button or menu element not found.");
    }
}

function populateMobileMenu() {
    const desktopNav = document.querySelector('nav .hidden.lg\\:flex.items-center.space-x-6');
    const mobileMenuUl = document.getElementById('mobile-menu').querySelector('ul');
    
    if (desktopNav && mobileMenuUl) {
        mobileMenuUl.innerHTML = desktopNav.innerHTML;
        
        mobileMenuUl.querySelectorAll('li').forEach(li => {
            li.classList.add('w-full');
            const a = li.querySelector('a');
            if(a) {
                a.classList.add('block', 'py-2', 'px-3', 'rounded', 'hover:bg-gray-100');
            }
            const img = li.querySelector('img');
            if(img) {
                img.remove();
            }
        });
        
        mobileMenuUl.classList.remove('space-x-6');
    }
}

function renderCarGrid(carData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Grid container "#${containerId}" not found.`);
        return;
    }

    if (carData.length === 0) {
        container.innerHTML = `<p class="text-gray-600 text-center col-span-full">No cars found matching your criteria.</p>`;
        return;
    }

    container.innerHTML = ""; 
    
    let allCardsHTML = "";
    carData.forEach(car => {
        allCardsHTML += `
            <div class="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div class="relative">
                    <img src="${car.image}" alt="${car.name}" class="w-full h-48 object-contain rounded-lg mb-4">
                    <button class="like-button absolute top-2 right-2 bg-white/70 p-1.5 rounded-full hover:bg-white">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/outline/heart.svg" class="h-5 w-5 text-gray-700"/>
                    </button>
                </div>
                
                <div class="flex justify-between items-center mb-2">
                    <h3 class="text-lg font-bold text-gray-900 truncate">${car.name}</h3>
                    <div class="flex items-center space-x-1">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/solid/star.svg" class="h-4 w-4 text-yellow-500"/>
                        <span class="text-sm font-semibold">${car.rating}</span>
                        <span class="text-sm text-gray-500">(${car.reviews})</span>
                    </div>
                </div>

                <p class="flex items-center space-x-1.5 text-sm text-gray-600 mb-4">
                    <img src="https://unpkg.com/heroicons@2.1.3/24/solid/map-pin.svg" class="h-4 w-4 text-gray-400"/>
                    <span>${car.location}</span>
                </p>

                <div class="grid grid-cols-2 gap-3 text-sm text-gray-700 mb-4">
                    <span class="flex items-center space-x-1.5">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/solid/map.svg" class="h-4 w-4 text-gray-400"/>
                        <span>${car.mileage}</span>
                    </span>
                    <span class="flex items-center space-x-1.5">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/solid/cog.svg" class="h-4 w-4 text-gray-400"/>
                        <span>${car.transmission}</span>
                    </span>
                    <span class="flex items-center space-x-1.5">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/solid/beaker.svg" class="h-4 w-4 text-gray-400"/>
                        <span>${car.fuel}</span>
                    </span>
                    <span class="flex items-center space-x-1.5">
                        <img src="https://unpkg.com/heroicons@2.1.3/24/solid/user-group.svg" class="h-4 w-4 text-gray-400"/>
                        <span>${car.capacity}</span>
                    </span>
                </div>

                <div class="border-t border-gray-100 pt-4 flex justify-between items-center">
                    <div>
                        <span class="text-sm text-gray-500">from </span>
                        <span class="text-xl font-bold text-gray-900">$${car.price}</span>
                    </div>
                    <a href="#" class="text-black font-semibold text-sm hover:underline">
                        Book Now
                    </a>
                </div>
            </div>
        `;
    });

    container.innerHTML = allCardsHTML;
}

function renderTestimonials(testimonialData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`Testimonial container "#${containerId}" not found.`);
        return;
    }

    container.innerHTML = ""; 

    testimonialData.forEach(item => {
        let starsHTML = '';
        for (let i = 0; i < 5; i++) {
            starsHTML += `<img src="https://unpkg.com/heroicons@2.1.3/24/solid/star.svg" class="h-5 w-5 text-yellow-500"/>`;
        }

        const cardHTML = `
            <div class="flex-shrink-0 w-[380px] bg-white border border-gray-200 rounded-2xl p-6 shadow-lg shadow-gray-900/5">
                <h4 class="text-lg font-bold text-gray-900 mb-3">${item.title}</h4>
                <p class="text-gray-600 text-sm leading-relaxed mb-6">${item.comment}</p>
                
                <div class="flex justify-between items-center">
                    <div class="flex items-center space-x-3">
                        <img src="${item.avatar}" alt="${item.name}" class="w-12 h-12 rounded-full object-cover">
                        <div>
                            <p class="font-bold text-gray-900">${item.name}</p>
                            <p class="text-sm text-gray-500">${item.location}</p>
                        </div>
                    </div>
                    <div class="flex items-center space-x-0.5">
                        ${starsHTML}
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}

function renderFaqAccordion(faqData, containerId) {
    const container = document.getElementById(containerId);
    if (!container) {
        console.warn(`FAQ container "#${containerId}" not found.`);
        return;
    }

    container.innerHTML = ""; 

    faqData.forEach((faq, index) => {
        const isOpen = index === 0; 
        const itemHTML = `
            <div class="faq-item mb-4 rounded-xl shadow-md ${isOpen ? 'bg-black text-white' : 'bg-white text-gray-900'}" data-faq-id="${faq.id}">
                <button class="faq-question w-full flex items-center justify-between p-6 cursor-pointer focus:outline-none">
                    <div class="flex items-center space-x-6">
                        <span class="text-2xl font-bold ${isOpen ? 'text-yellow-400' : 'text-gray-400'}">0${index + 1}</span>
                        <span class="text-lg font-semibold text-left ${isOpen ? 'text-white' : 'text-gray-900'}">${faq.question}</span>
                    </div>
                    <img src="${isOpen ? 'https://unpkg.com/heroicons@2.1.3/24/solid/x-mark.svg' : 'https://unpkg.com/heroicons@2.1.3/24/solid/plus.svg'}" 
                         class="h-6 w-6 transition-transform duration-300 ${isOpen ? 'text-yellow-400' : 'text-gray-400'}"
                         alt="${isOpen ? 'Close' : 'Open'}">
                </button>
                <div class="faq-answer ${isOpen ? 'block' : 'hidden'} px-6 pb-6 text-sm leading-relaxed ${isOpen ? 'text-gray-300' : 'text-gray-600'}">
                    <p>${faq.answer}</p>
                </div>
            </div>
        `;
        container.innerHTML += itemHTML;
    });
    initializeFaqAccordion(containerId);
}

function initializeFaqAccordion(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.querySelectorAll('.faq-question').forEach(button => {
        button.addEventListener('click', () => {
            const item = button.closest('.faq-item');
            const answer = item.querySelector('.faq-answer');
            const icon = button.querySelector('img');
            const numberSpan = button.querySelector('span:first-child'); 
            const questionSpan = button.querySelector('span:nth-child(2)'); 

            const isOpen = !answer.classList.contains('hidden');

            container.querySelectorAll('.faq-item').forEach(otherItem => {
                const otherAnswer = otherItem.querySelector('.faq-answer');
                const otherIcon = otherItem.querySelector('.faq-question img');
                const otherNumberSpan = otherItem.querySelector('.faq-question span:first-child');
                const otherQuestionSpan = otherItem.querySelector('.faq-question span:nth-child(2)');


                if (otherItem !== item && !otherAnswer.classList.contains('hidden')) {
                    otherAnswer.classList.add('hidden');
                    otherItem.classList.remove('bg-black', 'text-white');
                    otherItem.classList.add('bg-white', 'text-gray-900');
                    otherIcon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/plus.svg';
                    otherIcon.classList.remove('text-yellow-400');
                    otherIcon.classList.add('text-gray-400');
                    otherNumberSpan.classList.remove('text-yellow-400');
                    otherNumberSpan.classList.add('text-gray-400');
                    otherQuestionSpan.classList.remove('text-white');
                    otherQuestionSpan.classList.add('text-gray-900');
                }
            });

            answer.classList.toggle('hidden');
            if (isOpen) {
                item.classList.remove('bg-black', 'text-white');
                item.classList.add('bg-white', 'text-gray-900');
                icon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/plus.svg';
                icon.classList.remove('text-yellow-400');
                icon.classList.add('text-gray-400');
                numberSpan.classList.remove('text-yellow-400');
                numberSpan.classList.add('text-gray-400');
                questionSpan.classList.remove('text-white');
                questionSpan.classList.add('text-gray-900');

            } else {
                item.classList.add('bg-black', 'text-white');
                item.classList.remove('bg-white', 'text-gray-900');
                icon.src = 'https://unpkg.com/heroicons@2.1.3/24/solid/x-mark.svg';
                icon.classList.remove('text-gray-400');
                icon.classList.add('text-yellow-400');
                numberSpan.classList.remove('text-gray-400');
                numberSpan.classList.add('text-yellow-400');
                questionSpan.classList.remove('text-gray-900');
                questionSpan.classList.add('text-white');
            }
        });
    });
}