const splitLanding = document.getElementById('split-landing');
const leftSplit = document.querySelector('.split.left');
const rightSplit = document.querySelector('.split.right');

const btnDev = document.getElementById('btn-dev');
const btnPhoto = document.getElementById('btn-photo');

const devSection = document.getElementById('dev-section');
const photoSection = document.getElementById('photo-section');

// Split Screen Hover Effects
leftSplit.addEventListener('mouseenter', () => {
  splitLanding.classList.add('hover-left');
});

leftSplit.addEventListener('mouseleave', () => {
  splitLanding.classList.remove('hover-left');
});

rightSplit.addEventListener('mouseenter', () => {
  splitLanding.classList.add('hover-right');
});

rightSplit.addEventListener('mouseleave', () => {
  splitLanding.classList.remove('hover-right');
});

// Navigation Logic
btnDev.addEventListener('click', (e) => {
    e.preventDefault();
    openSection('dev');
});

btnPhoto.addEventListener('click', (e) => {
    e.preventDefault();
    openSection('photo');
});

function openSection(type) {
    if (type === 'dev') {
        devSection.style.display = 'block';
        document.body.style.overflow = 'auto'; // Enable scrolling
        // Smooth scroll to top
        window.scrollTo(0,0);
        splitLanding.style.display = 'none'; // Hide landing
    } else if (type === 'photo') {
        photoSection.style.display = 'block';
        document.body.style.overflow = 'auto';
        window.scrollTo(0,0);
        splitLanding.style.display = 'none';
    }
}

// Global function for Back button
window.goBack = function() {
    devSection.style.display = 'none';
    photoSection.style.display = 'none';
    splitLanding.style.display = 'block'; // Show landing
    document.body.style.overflow = 'hidden'; // Disable scroll for landing
};
