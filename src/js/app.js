// ====================
// 漂浮爱心背景
// ====================
function createFloatingHearts() {
    const container = document.getElementById('floating-hearts');
    const heartCount = 15;

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.textContent = '❤️';
        heart.style.left = Math.random() * 100 + '%';
        heart.style.top = Math.random() * 100 + '%';
        heart.style.animationDelay = Math.random() * 8 + 's';
        heart.style.fontSize = (16 + Math.random() * 24) + 'px';
        container.appendChild(heart);
    }
}

// ====================
// 点击粒子效果
// ====================
function createParticles(x, y) {
    const particleCount = 12;
    const hearts = ['❤️', '💕', '💖', '💗', '💝'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = hearts[Math.floor(Math.random() * hearts.length)];

        // 随机扩散方向
        const angle = (Math.PI * 2 * i) / particleCount;
        const distance = 50 + Math.random() * 100;
        const tx = Math.cos(angle) * distance;
        const ty = Math.sin(angle) * distance;

        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.fontSize = (16 + Math.random() * 16) + 'px';

        document.body.appendChild(particle);

        // 动画结束后移除
        setTimeout(() => {
            particle.remove();
        }, 1000);
    }
}

// 监听点击事件
document.addEventListener('click', function(e) {
    // 排除点击提示区域
    if (e.target.closest('.click-hint')) {
        return;
    }
    createParticles(e.clientX, e.clientY);
});

// ====================
// 滚动淡入效果
// ====================
function setupScrollAnimation() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.2,
        rootMargin: '0px 0px -100px 0px'
    });

    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// ====================
// 平滑滚动导航
// ====================
function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ====================
// 初始化
// ====================
document.addEventListener('DOMContentLoaded', function() {
    createFloatingHearts();
    setupScrollAnimation();
    setupSmoothScroll();

    // 添加页面加载动画
    setTimeout(() => {
        document.querySelector('.big-heart')?.classList.add('visible');
        document.querySelector('.title')?.classList.add('visible');
    }, 300);
});