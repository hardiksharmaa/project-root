async function fetchCarData() {
    try {
        const response = await fetch('./src/data/cars.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Could not fetch car data:", error);
        return []; 
    }
}

async function fetchTestimonialData() {
    try {
        const response = await fetch('./src/data/testimonials.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Could not fetch testimonial data:", error);
        return []; 
    }
}

async function fetchFaqData() {
    try {
        const response = await fetch('./src/data/faq.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Could not fetch FAQ data:", error);
        return []; 
    }
}