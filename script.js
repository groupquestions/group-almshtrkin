// Background Particles Generator
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    
    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');
    
    if(mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            navLinks.classList.toggle('show');
        });
    }

    // Quiz Options Selection
    const options = document.querySelectorAll('.option-btn');
    if(options.length > 0) {
        options.forEach(option => {
            option.addEventListener('click', function() {
                // Remove selected class from all
                options.forEach(opt => opt.classList.remove('selected'));
                // Add to clicked
                this.classList.add('selected');
            });
        });
    }
});

function createParticles() {
    const container = document.getElementById('particles');
    if(!container) return;
    
    const particleCount = 30;
    
    for(let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random size
        const size = Math.random() * 8 + 2;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        
        // Random position
        particle.style.left = `${Math.random() * 100}vw`;
        
        // Random animation delay and duration
        particle.style.animationDelay = `${Math.random() * 15}s`;
        particle.style.animationDuration = `${Math.random() * 10 + 10}s`;
        
        container.appendChild(particle);
    }
}
