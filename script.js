const arrow = document.getElementById('cursor-arrow');
const outline = document.getElementById('cursor-outline');
const transitionLayer = document.getElementById('page-transition');

const isTouchDevice = window.matchMedia("(pointer: coarse)").matches;

if (!isTouchDevice && arrow && outline) {
    let mouse = { x: 0, y: 0 };
    let pos = { x: 0, y: 0 };
    let target = null;
    const lerp = (a, b, n) => (1 - n) * a + n * b;

    window.addEventListener('mousemove', e => { 
        mouse.x = e.clientX; 
        mouse.y = e.clientY; 
    });

    const updateCursor = () => {
        arrow.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
        let targetX = target ? target.getBoundingClientRect().left + target.getBoundingClientRect().width / 2 : mouse.x;
        let targetY = target ? target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2 : mouse.y;
        pos.x = lerp(pos.x, targetX, 0.15);
        pos.y = lerp(pos.y, targetY, 0.15);
        outline.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
        requestAnimationFrame(updateCursor);
    };
    updateCursor();

    // Магнитные элементы
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mouseenter', () => {
            target = el;
            const rect = el.getBoundingClientRect();
            arrow.style.opacity = "0";
            outline.style.width = `${rect.width}px`;
            outline.style.height = `${rect.height}px`;
            outline.style.borderRadius = window.getComputedStyle(el).borderRadius;
            outline.style.background = "rgba(255, 255, 255, 0.05)";
        });
        el.addEventListener('mouseleave', () => {
            target = null;
            arrow.style.opacity = "1";
            outline.style.width = '40px'; outline.style.height = '40px';
            outline.style.borderRadius = '50%'; outline.style.background = 'transparent';
        });
    });
}

let mouse = { x: 0, y: 0 };
let pos = { x: 0, y: 0 };
let target = null;
const lerp = (a, b, n) => (1 - n) * a + n * b;

window.addEventListener('mousemove', e => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
});

const updateCursor = () => {
    if (arrow) arrow.style.transform = `translate(${mouse.x}px, ${mouse.y}px)`;
    let targetX = target ? target.getBoundingClientRect().left + target.getBoundingClientRect().width / 2 : mouse.x;
    let targetY = target ? target.getBoundingClientRect().top + target.getBoundingClientRect().height / 2 : mouse.y;
    pos.x = lerp(pos.x, targetX, 0.15);
    pos.y = lerp(pos.y, targetY, 0.15);
    if (outline) outline.style.transform = `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)`;
    requestAnimationFrame(updateCursor);
};
updateCursor();

function initEffects() {
    document.querySelectorAll('.magnetic').forEach(el => {
        el.addEventListener('mouseenter', () => {
            target = el;
            const rect = el.getBoundingClientRect();
            if (arrow) arrow.style.opacity = "0";
            if (outline) {
                outline.style.width = `${rect.width}px`;
                outline.style.height = `${rect.height}px`;
                outline.style.borderRadius = window.getComputedStyle(el).borderRadius;
                outline.style.background = "rgba(255, 255, 255, 0.05)";
            }
        });
        el.addEventListener('mouseleave', () => {
            target = null;
            if (arrow) arrow.style.opacity = "1";
            if (outline) {
                outline.style.width = '40px'; outline.style.height = '40px';
                outline.style.borderRadius = '50%'; outline.style.background = 'transparent';
            }
        });
    });

    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', e => {
            const href = link.getAttribute('href');
            if (href && !href.startsWith('#') && href !== 'javascript:void(0)') {
                e.preventDefault();
                transitionLayer.style.opacity = '1';
                setTimeout(() => { window.location.href = href; }, 600);
            }
        });
    });
}

initEffects();

window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        if (transitionLayer) transitionLayer.style.opacity = '0';
    }, 100);
});

const tiltCard = document.querySelector('.tilt-card');
const tiltContainer = document.querySelector('.tilt-container');

if (tiltContainer && tiltCard) {
    tiltContainer.addEventListener('mousemove', (e) => {
        const rect = tiltContainer.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 25;
        const rotateY = (centerX - x) / 25;
        
        tiltCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    tiltContainer.addEventListener('mouseleave', () => {
        tiltCard.style.transform = `rotateX(0deg) rotateY(0deg)`;
    });
}