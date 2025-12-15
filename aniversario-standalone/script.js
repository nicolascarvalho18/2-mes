

function createParticles() {
    const container = document.getElementById('particlesContainer');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';


        const left = Math.random() * 100;
        const top = Math.random() * 20; 

        particle.style.left = left + '%';
        particle.style.top = top + '%';


        const duration = 3 + Math.random() * 2;
        const delay = Math.random() * 2;

        particle.style.animation = `float ${duration}s ease-in-out infinite`;
        particle.style.animationDelay = delay + 's';

        container.appendChild(particle);
    }
}


document.addEventListener('DOMContentLoaded', function() {
    createParticles();

 
    const hearts = document.querySelectorAll('.heart');
    hearts.forEach(heart => {
        heart.addEventListener('click', function() {
            createClickAnimation(event);
        });
    });

    const flowers = document.querySelectorAll('.flower');
    flowers.forEach(flower => {
        flower.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.2)';
        });
        flower.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    });
});


function createClickAnimation(event) {
    const x = event.clientX;
    const y = event.clientY;

  
    const floatingText = document.createElement('div');
    floatingText.textContent = '💜';
    floatingText.style.position = 'fixed';
    floatingText.style.left = x + 'px';
    floatingText.style.top = y + 'px';
    floatingText.style.fontSize = '2rem';
    floatingText.style.pointerEvents = 'none';
    floatingText.style.zIndex = '9999';
    floatingText.style.animation = 'float 2s ease-out forwards';

    document.body.appendChild(floatingText);

  
    setTimeout(() => {
        floatingText.remove();
    }, 2000);
}



window.addEventListener('resize', function() {
 
    const container = document.getElementById('particlesContainer');
    const screenWidth = window.innerWidth;
    const currentParticles = container.querySelectorAll('.particle').length;

    if (screenWidth < 768 && currentParticles > 10) {
      
        const particlesToRemove = container.querySelectorAll('.particle');
        for (let i = 10; i < particlesToRemove.length; i++) {
            particlesToRemove[i].remove();
        }
    }
});


document.addEventListener('keydown', function(event) {
    if (event.key === 'Enter') {
        const hearts = document.querySelectorAll('.heart');
        hearts.forEach(heart => {
            heart.style.transform = 'scale(1.2)';
            setTimeout(() => {
                heart.style.transform = 'scale(1)';
            }, 200);
        });
    }
});


if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.style.setProperty('--animation-duration', '0.01ms');
}

if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {

    console.log('Dark mode detected');
}
