// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// 导航栏滚动效果
let lastScroll = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    // 添加阴影效果
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.boxShadow = 'none';
    }

    lastScroll = currentScroll;
});

// 滚动动画观察器
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-on-scroll');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// 观察需要动画的元素
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll('.feature-card, .step-card, .model-card, .doc-link, .bonus-card');
    animateElements.forEach(el => observer.observe(el));
});

// 复制邀请码功能
const codeElements = document.querySelectorAll('.code-value, .code');
codeElements.forEach(el => {
    el.style.cursor = 'pointer';
    el.title = '点击复制';

    el.addEventListener('click', function () {
        const text = this.textContent;
        navigator.clipboard.writeText(text).then(() => {
            // 显示复制成功提示
            const originalText = this.textContent;
            this.textContent = '已复制!';
            this.style.color = '#10b981';

            setTimeout(() => {
                this.textContent = originalText;
                this.style.color = '';
            }, 1500);
        }).catch(err => {
            console.error('复制失败:', err);
            alert('复制失败，请手动复制: ' + text);
        });
    });
});

// 图片懒加载
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src || img.src;
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// 飞书 iframe 加载检测
const feishuIframe = document.querySelector('.feishu-iframe');
const embedFallback = document.querySelector('.embed-fallback');

if (feishuIframe) {
    feishuIframe.addEventListener('error', () => {
        embedFallback.style.display = 'block';
        feishuIframe.style.display = 'none';
    });

    // 检测 iframe 是否加载成功
    setTimeout(() => {
        try {
            if (!feishuIframe.contentDocument && !feishuIframe.contentWindow) {
                embedFallback.style.display = 'block';
            }
        } catch (e) {
            // CORS 错误是预期的，说明 iframe 可能正常加载
            console.log('Iframe loaded (CORS expected)');
        }
    }, 3000);
}

// 移动端菜单切换（如果需要）
const createMobileMenu = () => {
    const navLinks = document.querySelector('.nav-links');
    if (window.innerWidth <= 768 && navLinks) {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
    }
};

window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// 添加页面加载完成后的淡入效果
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease-in';
        document.body.style.opacity = '1';
    }, 100);
});

console.log('🎬 即梦 Seedance 2.0 教程加载完成');
