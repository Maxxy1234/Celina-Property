/* 
   CelinaProperty - Interactive Logic & SEO Optimized Content
   Author: Manus (10-year experienced designer/developer)
*/

// Property Data with SEO-friendly descriptions
const properties = {
    sale: [
        {
            id: 1,
            title: "Modern Luxury Bungalow in Damansara Heights",
            location: "Damansara Heights, Kuala Lumpur",
            price: "RM 8,500,000",
            type: "Bungalow",
            beds: 6,
            baths: 7,
            size: "6,500 sqft",
            image: "assets/images/prop1.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 2,
            title: "Exclusive Penthouse with KLCC City View",
            location: "KLCC, Kuala Lumpur",
            price: "RM 4,200,000",
            type: "Condo",
            beds: 4,
            baths: 4,
            size: "3,200 sqft",
            image: "assets/images/prop2.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 3,
            title: "Contemporary Semi-D in Mont Kiara",
            location: "Mont Kiara, Kuala Lumpur",
            price: "RM 3,800,000",
            type: "Semi-D",
            beds: 5,
            baths: 5,
            size: "4,000 sqft",
            image: "assets/images/prop3.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 4,
            title: "Exclusive Garden Villa in Bangsar",
            location: "Bangsar, Kuala Lumpur",
            price: "RM 5,500,000",
            type: "Villa",
            beds: 5,
            baths: 6,
            size: "5,200 sqft",
            image: "assets/images/hero.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 5,
            title: "Sky Residence Penthouse Bukit Bintang",
            location: "Bukit Bintang, Kuala Lumpur",
            price: "RM 6,900,000",
            type: "Condo",
            beds: 4,
            baths: 5,
            size: "4,500 sqft",
            image: "assets/images/rent_card.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 6,
            title: "Classic Mansion in Ampang Hilir",
            location: "Ampang Hilir, Kuala Lumpur",
            price: "RM 12,000,000",
            type: "Bungalow",
            beds: 8,
            baths: 9,
            size: "10,000 sqft",
            image: "assets/images/sale_card.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 7,
            title: "Modern Link House in Petaling Jaya",
            location: "Petaling Jaya, Selangor",
            price: "RM 1,800,000",
            type: "Terrace",
            beds: 4,
            baths: 4,
            size: "2,400 sqft",
            image: "assets/images/prop1.jpg",
            link: "https://www.iproperty.com.my/"
        }
    ],
    rent: [
        {
            id: 101,
            title: "Luxury Condo for Rent in Mont Kiara",
            location: "Mont Kiara, Kuala Lumpur",
            price: "RM 8,500 /mo",
            type: "Condo",
            beds: 3,
            baths: 2,
            size: "1,500 sqft",
            image: "assets/images/prop2.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 102,
            title: "Spacious Family Home in Tropicana",
            location: "Tropicana, Selangor",
            price: "RM 12,000 /mo",
            type: "Semi-D",
            beds: 5,
            baths: 4,
            size: "3,500 sqft",
            image: "assets/images/prop3.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 103,
            title: "KLCC View Apartment for Rent",
            location: "Jalan Ampang, Kuala Lumpur",
            price: "RM 6,000 /mo",
            type: "Condo",
            beds: 2,
            baths: 2,
            size: "1,100 sqft",
            image: "assets/images/prop1.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 104,
            title: "Modern Studio in Bangsar South",
            location: "Bangsar South, Kuala Lumpur",
            price: "RM 3,500 /mo",
            type: "Studio",
            beds: 1,
            baths: 1,
            size: "600 sqft",
            image: "assets/images/hero.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 105,
            title: "Executive Suite in Cyberjaya",
            location: "Cyberjaya, Selangor",
            price: "RM 4,500 /mo",
            type: "Condo",
            beds: 3,
            baths: 2,
            size: "1,300 sqft",
            image: "assets/images/rent_card.jpg",
            link: "https://www.iproperty.com.my/"
        },
        {
            id: 106,
            title: "Luxury Penthouse for Rent in Damansara",
            location: "Damansara, Kuala Lumpur",
            price: "RM 25,000 /mo",
            type: "Penthouse",
            beds: 5,
            baths: 6,
            size: "5,000 sqft",
            image: "assets/images/sale_card.jpg",
            link: "https://www.iproperty.com.my/"
        }
    ]
};

let currentTab = 'sale';
let itemsShown = 6;

// DOM Elements
const propertyContainer = document.getElementById('property-container');
const tabBtns = document.querySelectorAll('.tab-btn');
const loadMoreBtn = document.getElementById('load-more');
const leadForm = document.getElementById('lead-form');
const successModal = document.getElementById('success-modal');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderProperties();
    
    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTab = btn.dataset.tab;
            itemsShown = 6;
            renderProperties();
        });
    });

    // Load More
    loadMoreBtn.addEventListener('click', () => {
        itemsShown += 6;
        renderProperties();
    });

    // Form Submission
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Show success message
            successModal.style.display = 'flex';
            leadForm.reset();
        });
    }

    // Sticky Navbar on Scroll
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.padding = '10px 0';
            navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.2)';
        } else {
            navbar.style.padding = '20px 0';
            navbar.style.boxShadow = 'none';
        }
    });
});

// Render Properties with SEO-friendly structure
function renderProperties() {
    const data = properties[currentTab];
    const visibleData = data.slice(0, itemsShown);
    
    propertyContainer.innerHTML = '';
    
    visibleData.forEach(prop => {
        const card = document.createElement('article'); // Use article for SEO
        card.className = 'property-card fade-in';
        card.innerHTML = `
            <div class="property-img">
                <img src="${prop.image}" alt="${prop.title} in ${prop.location}" loading="lazy">
            </div>
            <div class="property-info">
                <h3>${prop.title}</h3>
                <div class="property-location">
                    <i class="fas fa-map-marker-alt" aria-hidden="true"></i> ${prop.location}
                </div>
                <div class="property-price">${prop.price}</div>
                <div class="property-features">
                    <span><i class="fas fa-home" aria-hidden="true"></i> ${prop.type}</span>
                    <span><i class="fas fa-bed" aria-hidden="true"></i> ${prop.beds} Beds</span>
                    <span><i class="fas fa-bath" aria-hidden="true"></i> ${prop.baths} Baths</span>
                    <span><i class="fas fa-vector-square" aria-hidden="true"></i> ${prop.size}</span>
                </div>
                <a href="${prop.link}" target="_blank" class="btn" rel="noopener">View on iProperty</a>
            </div>
        `;
        propertyContainer.appendChild(card);
    });

    // Hide Load More if no more items
    if (itemsShown >= data.length) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-block';
    }
}

// Scroll to Tab from Category Cards
function scrollToTab(tab) {
    const propertiesSection = document.getElementById('properties');
    propertiesSection.scrollIntoView({ behavior: 'smooth' });
    
    const targetBtn = document.querySelector(`.tab-btn[data-tab="${tab}"]`);
    if (targetBtn) {
        targetBtn.click();
    }
}

// Modal Control
function closeModal() {
    successModal.style.display = 'none';
}

// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const navMenu = document.querySelector('.nav-menu');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        if (navMenu.classList.contains('mobile-active')) {
            navMenu.style.display = 'block';
            navMenu.style.position = 'absolute';
            navMenu.style.top = '100%';
            navMenu.style.left = '0';
            navMenu.style.width = '100%';
            navMenu.style.backgroundColor = 'var(--primary-dark-navy)';
            navMenu.style.padding = '20px';
            navMenu.querySelector('ul').style.flexDirection = 'column';
            navMenu.querySelector('ul').style.gap = '15px';
        } else {
            navMenu.style.display = 'none';
        }
    });
}
