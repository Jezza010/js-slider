const projects = [
    {
        id: 0,
        name: 'ROSTOV-ON-DON, ADMIRAL',
        city: 'Rostov-on-Don',
        district: 'LCD admiral',
        area: '81 m2',
        repairTime: '3.5 months',
        repairCost: 'Upon request',
        image: 'assets/1.png'
    },
    {
        id: 1,
        name: 'SOCHI THIEVES',
        city: 'Sochi',
        district: 'Thieves',
        area: '105 m2',
        repairTime: '4 months',
        repairCost: 'Upon request',
        image: 'assets/2.png'
    },
    {
        id: 2,
        name: 'ROSTOV-ON-DON PATRIOTIC',
        city: 'Rostov-on-Don',
        district: 'Patriotic',
        area: '93 m2',
        repairTime: '3 months',
        repairCost: 'Upon request',
        image: 'assets/3.png'
    }
];

let currentSlide = 0;

const projectImage = document.getElementById('project-image');
const cityValue = document.getElementById('city-value');
const areaValue = document.getElementById('area-value');
const timeValue = document.getElementById('time-value');
const costValue = document.getElementById('cost-value');
const navLinks = document.querySelectorAll('.nav-link');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function updateSlide(index) {
    if (index < 0) {
        index = projects.length - 1;
    } else if (index >= projects.length) {
        index = 0;
    }
    
    currentSlide = index;
    const project = projects[index];

    projectImage.src = project.image;
    projectImage.alt = `${project.name} - Project image`;

    cityValue.innerHTML = `${project.city}<br>${project.district}`;
    areaValue.textContent = project.area;
    timeValue.textContent = project.repairTime;
    costValue.textContent = project.repairCost;
   
    navLinks.forEach((link, i) => {
        if (i === index) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    dots.forEach((dot, i) => {
        if (i === index) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

function nextSlide() {
    const nextIndex = currentSlide + 1;
    updateSlide(nextIndex);
}

function prevSlide() {
    const prevIndex = currentSlide - 1;
    updateSlide(prevIndex);
}

function goToSlide(index) {
    updateSlide(index);
}

function initSlider() {
    updateSlide(0);

    nextBtn.addEventListener('click', nextSlide);
    prevBtn.addEventListener('click', prevSlide);

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            goToSlide(index);
        });
    });
    
    navLinks.forEach((link, index) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            goToSlide(index);
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSlider);
} else {
    initSlider();
}
