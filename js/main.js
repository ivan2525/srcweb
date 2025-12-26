/**
 * 中山云蝶软件技术有限公司 - 官网交互脚本
 * 功能：导航菜单、滚动效果、动画触发、粒子背景
 */

// ==================== 1. DOM元素获取 ====================
// 获取页面中需要操作的元素，存储为变量方便后续使用

const navbar = document.getElementById('navbar');           // 顶部导航栏
const navToggle = document.getElementById('navToggle');     // 移动端菜单按钮
const navMenu = document.getElementById('navMenu');         // 导航菜单
const navLinks = document.querySelectorAll('.nav-link');    // 所有导航链接
const backToTop = document.getElementById('backToTop');     // 返回顶部按钮
const sections = document.querySelectorAll('.section');     // 所有区块
const particlesContainer = document.getElementById('particles'); // 粒子容器

// ==================== 2. 导航栏功能 ====================

/**
 * 2.1 移动端菜单切换
 * 点击汉堡菜单按钮时，显示或隐藏导航菜单
 */
navToggle.addEventListener('click', function() {
    // 切换按钮的激活状态（X形状）
    this.classList.toggle('active');
    // 切换菜单的显示状态
    navMenu.classList.toggle('active');
    // 当菜单打开时，禁止页面滚动
    document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
});

/**
 * 2.2 点击导航链接后关闭菜单（移动端）
 * 用户点击菜单项后，自动关闭菜单
 */
navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        // 移除按钮激活状态
        navToggle.classList.remove('active');
        // 隐藏菜单
        navMenu.classList.remove('active');
        // 恢复页面滚动
        document.body.style.overflow = '';
    });
});

/**
 * 2.3 滚动时导航栏样式变化
 * 页面滚动超过一定距离后，导航栏添加背景色
 */
function handleNavbarScroll() {
    // 当滚动距离超过50px时，添加scrolled类
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

// ==================== 3. 平滑滚动 ====================

/**
 * 3.1 点击导航链接平滑滚动到对应区块
 * 使用原生scrollIntoView实现平滑滚动效果
 */
navLinks.forEach(function(link) {
    link.addEventListener('click', function(event) {
        // 阻止默认的跳转行为
        event.preventDefault();
        
        // 获取链接的href属性（如 #services）
        const targetId = this.getAttribute('href');
        // 找到对应的目标元素
        const targetElement = document.querySelector(targetId);
        
        // 如果目标元素存在，平滑滚动到该位置
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',     // 平滑滚动
                block: 'start'          // 滚动到元素顶部
            });
        }
    });
});

// ==================== 4. 返回顶部按钮 ====================

/**
 * 4.1 控制返回顶部按钮的显示/隐藏
 * 滚动超过一屏高度时显示按钮
 */
function handleBackToTopVisibility() {
    // 当滚动距离超过视窗高度时，显示返回顶部按钮
    if (window.scrollY > window.innerHeight) {
        backToTop.classList.add('visible');
    } else {
        backToTop.classList.remove('visible');
    }
}

/**
 * 4.2 点击返回顶部按钮
 * 平滑滚动回页面顶部
 */
backToTop.addEventListener('click', function() {
    window.scrollTo({
        top: 0,                 // 滚动到顶部
        behavior: 'smooth'      // 平滑滚动
    });
});

// ==================== 5. 滚动动画效果 ====================

/**
 * 5.1 检测元素是否进入视窗
 * 当元素进入视窗时，添加visible类触发动画
 */
function handleScrollAnimations() {
    // 获取所有需要动画的元素
    const animatedElements = document.querySelectorAll('.fade-in, .slide-left, .slide-right, .scale-in');
    
    animatedElements.forEach(function(element) {
        // 获取元素相对于视窗的位置
        const elementTop = element.getBoundingClientRect().top;
        // 计算触发点（元素进入视窗80%位置时触发）
        const triggerPoint = window.innerHeight * 0.8;
        
        // 如果元素顶部进入触发点，添加visible类
        if (elementTop < triggerPoint) {
            element.classList.add('visible');
        }
    });
}

/**
 * 5.2 为卡片和区块添加滚动动画类
 * 页面加载时，为需要动画的元素添加对应的类
 */
function initScrollAnimations() {
    // 为服务卡片添加淡入动画
    document.querySelectorAll('.service-card').forEach(function(card, index) {
        card.classList.add('fade-in');
        // 添加延迟，实现依次出现效果
        card.style.transitionDelay = (index * 0.1) + 's';
    });
    
    // 为解决方案项添加滑入动画
    document.querySelectorAll('.solution-item').forEach(function(item, index) {
        // 奇偶项从不同方向滑入
        item.classList.add(index % 2 === 0 ? 'slide-left' : 'slide-right');
        item.style.transitionDelay = (index * 0.1) + 's';
    });
    
    // 为统计数据添加缩放动画
    document.querySelectorAll('.stat-item').forEach(function(stat, index) {
        stat.classList.add('scale-in');
        stat.style.transitionDelay = (index * 0.1) + 's';
    });
    
    // 为联系卡片添加淡入动画
    document.querySelectorAll('.contact-card').forEach(function(card, index) {
        card.classList.add('fade-in');
        card.style.transitionDelay = (index * 0.1) + 's';
    });
}

// ==================== 6. 粒子背景效果 ====================

/**
 * 6.1 创建粒子背景
 * 在首屏添加动态粒子效果，增加科技感
 */
function createParticles() {
    // 如果粒子容器不存在，直接返回
    if (!particlesContainer) return;
    
    // 粒子数量
    const particleCount = 50;
    
    // 创建多个粒子
    for (let i = 0; i < particleCount; i++) {
        createParticle();
    }
}

/**
 * 6.2 创建单个粒子
 * 粒子会在屏幕上随机位置出现，并向上漂浮
 */
function createParticle() {
    // 创建粒子元素
    const particle = document.createElement('div');
    
    // 随机大小（1-4px）
    const size = Math.random() * 3 + 1;
    
    // 设置粒子样式
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: rgba(168, 237, 234, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
        pointer-events: none;
        animation: particleFloat ${Math.random() * 10 + 10}s linear infinite;
        animation-delay: ${Math.random() * 5}s;
    `;
    
    // 添加到容器
    particlesContainer.appendChild(particle);
}

/**
 * 6.3 添加粒子动画样式
 * 动态创建CSS动画规则
 */
function addParticleStyles() {
    // 检查是否已存在样式
    if (document.getElementById('particle-styles')) return;
    
    // 创建style元素
    const style = document.createElement('style');
    style.id = 'particle-styles';
    
    // 定义粒子漂浮动画
    style.textContent = `
        @keyframes particleFloat {
            0% {
                transform: translateY(0) translateX(0);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100vh) translateX(${Math.random() * 100 - 50}px);
                opacity: 0;
            }
        }
    `;
    
    // 添加到页面
    document.head.appendChild(style);
}

// ==================== 7. 数字增长动画 ====================

/**
 * 7.1 数字从0增长到目标值的动画
 * 用于关于我们区块的统计数据展示
 */
function animateNumbers() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(function(numberElement) {
        // 获取目标数值
        const targetText = numberElement.textContent;
        // 提取数字部分
        const targetNumber = parseInt(targetText);
        // 获取后缀（如 + 或 %）
        const suffix = targetText.replace(/[0-9]/g, '');
        
        // 如果不是有效数字，跳过
        if (isNaN(targetNumber)) return;
        
        // 记录是否已经播放过动画
        if (numberElement.dataset.animated === 'true') return;
        
        // 检查元素是否在视窗内
        const elementTop = numberElement.getBoundingClientRect().top;
        const triggerPoint = window.innerHeight * 0.8;
        
        if (elementTop < triggerPoint) {
            // 标记为已动画
            numberElement.dataset.animated = 'true';
            
            // 动画配置
            let currentNumber = 0;
            const duration = 2000;      // 动画时长2秒
            const stepTime = 50;        // 每50ms更新一次
            const steps = duration / stepTime;
            const increment = targetNumber / steps;
            
            // 开始动画
            const timer = setInterval(function() {
                currentNumber += increment;
                
                // 当达到目标值时停止
                if (currentNumber >= targetNumber) {
                    currentNumber = targetNumber;
                    clearInterval(timer);
                }
                
                // 更新显示的数字
                numberElement.textContent = Math.floor(currentNumber) + suffix;
            }, stepTime);
        }
    });
}

// ==================== 8. 当前导航高亮 ====================

/**
 * 8.1 根据滚动位置高亮当前区块对应的导航链接
 */
function highlightCurrentSection() {
    // 当前滚动位置
    const scrollPosition = window.scrollY + window.innerHeight / 3;
    
    sections.forEach(function(section) {
        // 获取区块的位置和高度
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        // 判断当前滚动位置是否在该区块范围内
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // 移除所有导航链接的激活状态
            navLinks.forEach(function(link) {
                link.classList.remove('active');
            });
            
            // 找到对应的导航链接并添加激活状态
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// ==================== 9. 滚动事件监听 ====================

/**
 * 9.1 统一处理所有滚动相关的功能
 * 使用节流函数优化性能
 */
let isScrolling = false;

function onScroll() {
    // 防止频繁触发
    if (!isScrolling) {
        window.requestAnimationFrame(function() {
            // 执行所有滚动相关函数
            handleNavbarScroll();           // 导航栏背景
            handleBackToTopVisibility();    // 返回顶部按钮
            handleScrollAnimations();       // 滚动动画
            animateNumbers();               // 数字动画
            highlightCurrentSection();      // 导航高亮
            
            isScrolling = false;
        });
        isScrolling = true;
    }
}

// 添加滚动事件监听
window.addEventListener('scroll', onScroll, { passive: true });

// ==================== 10. 页面加载完成后初始化 ====================

/**
 * 10.1 DOM加载完成后执行初始化
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('云蝶软件官网加载完成');
    
    // 初始化粒子样式
    addParticleStyles();
    
    // 创建粒子背景
    createParticles();
    
    // 初始化滚动动画
    initScrollAnimations();
    
    // 触发一次滚动处理，初始化页面状态
    onScroll();
});

// ==================== 11. 窗口大小变化处理 ====================

/**
 * 11.1 窗口大小变化时重新计算
 */
window.addEventListener('resize', function() {
    // 如果是从移动端切换到桌面端，关闭移动菜单
    if (window.innerWidth > 768) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ==================== 12. 键盘导航支持 ====================

/**
 * 12.1 支持ESC键关闭移动端菜单
 */
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && navMenu.classList.contains('active')) {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
});

// ==================== 13. 页面可见性变化处理 ====================

/**
 * 13.1 当用户切换标签页时暂停动画，节省资源
 */
document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // 页面不可见，可以暂停一些动画
        console.log('页面被隐藏，暂停不必要的动画');
    } else {
        // 页面可见，恢复动画
        console.log('页面重新可见，恢复动画');
    }
});


