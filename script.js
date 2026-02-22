// ===== تفعيل الجسيمات =====
particlesJS('particles-js', {
    particles: {
        number: { value: 80, density: { enable: true, value_area: 800 } },
        color: { value: '#ffd700' },
        shape: { type: 'circle' },
        opacity: { value: 0.5, random: false },
        size: { value: 3, random: true },
        line_linked: {
            enable: true,
            distance: 150,
            color: '#ffd700',
            opacity: 0.4,
            width: 1
        },
        move: {
            enable: true,
            speed: 3,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },
    interactivity: {
        detect_on: 'canvas',
        events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' }
        }
    },
    retina_detect: true
});

// ===== بيانات الباقات =====
const packages = [
    {
        id: 1,
        name: '🥉 راعي برونزي',
        price: 2,
        icon: '🥉',
        duration: '15 يوم',
        features: [
            '⚡ 5 ساعات ضعف خبرة',
            '⭐ 1000 XP في الخادم',
            '💰 500,000 فلوس شرعي'
        ]
    },
    {
        id: 2,
        name: '🥈 راعي فضي',
        price: 4,
        icon: '🥈',
        duration: '30 يوم',
        features: [
            '⚡ 8 ساعات ضعف خبرة',
            '⭐ 2500 XP في الخادم',
            '💰 1,000,000 فلوس شرعي'
        ]
    },
    {
        id: 3,
        name: '🥇 راعي ذهبي',
        price: 6,
        icon: '🥇',
        duration: '30 يوم',
        features: [
            '⚡ 10 ساعات ضعف خبرة',
            '⭐ 5000 XP في الخادم',
            '💰 1,500,000 فلوس شرعي'
        ]
    },
    {
        id: 4,
        name: '🎯 راعي استراتيجي',
        price: 8,
        icon: '🎯',
        duration: '30 يوم',
        features: [
            '⚡ 12 ساعة ضعف خبرة',
            '⭐ 4000 XP في الخادم',
            '💰 2,500,000 فلوس شرعي',
            '🔫 رخصة سلاح 14 يوم'
        ]
    },
    {
        id: 5,
        name: '💪 راعي أساسي',
        price: 10,
        icon: '💪',
        duration: '30 يوم',
        features: [
            '⚡ 14 ساعة ضعف خبرة',
            '⭐ 4500 XP في الخادم',
            '💰 3,000,000 فلوس شرعي',
            '🔫 رخصة سلاح 15 يوم',
            '🏠 سكن خاص'
        ]
    },
    {
        id: 6,
        name: '👑 راعي بريميوم',
        price: 12,
        icon: '👑',
        duration: '30 يوم',
        features: [
            '⚡ 15 ساعة ضعف خبرة',
            '⭐ 5000 XP في الخادم',
            '💰 4,000,000 فلوس شرعي',
            '🔫 رخصة سلاح 30 يوم',
            '🏠 سكن خاص'
        ]
    },
    {
        id: 7,
        name: '💎 راعي بريميوم بلص',
        price: 20,
        icon: '💎',
        duration: '30 يوم',
        features: [
            '⚡ 15 ساعة ضعف خبرة',
            '⭐ 7000 XP في الخادم',
            '💰 6,000,000 فلوس شرعي',
            '🔫 رخصة سلاح 30 يوم',
            '🏠 سكن خاص'
        ]
    }
];

// ===== بيانات السيارات =====
const cars = [
    {
        id: 101,
        name: '🏎️ سيارة رياضية',
        price: 50,
        icon: '🏎️',
        features: ['سرعة عالية', 'تصميم رياضي', 'مميزات حصرية']
    },
    {
        id: 102,
        name: '🚗 سيارة عائلية',
        price: 30,
        icon: '🚗',
        features: ['رحبة', 'اقتصادية', 'أمان عالي']
    }
];

// ===== متغيرات عامة =====
let currentUser = null;
let currentProduct = null;

// ===== التحقق من الجلسة عند التحميل =====
document.addEventListener('DOMContentLoaded', () => {
    const user = localStorage.getItem('syd_user');
    if (user) {
        currentUser = JSON.parse(user);
    }
    // عرض الباقات افتراضياً
    showPackages();
});

// ===== دوال عرض المنتجات =====
function showPackages() {
    updateActiveTab(0);
    displayProducts(packages);
}

function showCars() {
    updateActiveTab(1);
    displayProducts(cars);
}

function showAll() {
    updateActiveTab(2);
    displayProducts([...packages, ...cars]);
}

function updateActiveTab(index) {
    document.querySelectorAll('.tab-btn').forEach((btn, i) => {
        if (i === index) btn.classList.add('active');
        else btn.classList.remove('active');
    });
}

function displayProducts(products) {
    const grid = document.getElementById('productsGrid');
    
    if (!products || products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 80px; background: rgba(255,215,0,0.05); border-radius: 30px;">
                <i class="fas fa-car" style="font-size: 60px; color: #FFD700; margin-bottom: 20px;"></i>
                <h2 style="color: #FFD700; font-size: 32px;">🚗 قريباً</h2>
                <p style="color: #99AAB5; font-size: 18px;">قسم السيارات قيد التطوير</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-icon">
                ${product.icon}
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                ${product.duration ? `
                    <div class="product-duration">
                        <i class="far fa-clock"></i> ${product.duration}
                    </div>
                ` : ''}
                <ul class="product-features">
                    ${product.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('')}
                </ul>
                <div class="product-price">
                    $${product.price}
                </div>
                <button class="buy-btn" onclick="openPurchaseModal(${product.id}, '${product.name}', ${product.price})">
                    <i class="fas fa-shopping-cart"></i>
                    اشتري الآن
                </button>
            </div>
        </div>
    `).join('');
}

// ===== دوال الشراء =====
function openPurchaseModal(id, name, price) {
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    if (confirm(`هل أنت متأكد من شراء ${name} مقابل $${price}؟`)) {
        purchaseProduct(id, name, price);
    }
}

async function purchaseProduct(id, name, price) {
    showNotification('⏳ جاري معالجة الطلب...');
    
    try {
        const response = await fetch('/api/create-ticket', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                userId: currentUser.id,
                productId: id,
                productName: name,
                productPrice: price
            })
        });
        
        const data = await response.json();
        
        if (data.success) {
            showNotification('✅ تم إنشاء التذكرة بنجاح!');
            window.open(data.jumpUrl, '_blank');
        } else {
            showNotification('❌ ' + (data.error || 'حدث خطأ'));
        }
    } catch (error) {
        showNotification('❌ فشل الاتصال بالخادم');
    }
}

// ===== دوال تسجيل الدخول =====
function showLoginModal() {
    document.getElementById('loginModal').classList.add('show');
}

function closeLoginModal() {
    document.getElementById('loginModal').classList.remove('show');
    resetLoginSteps();
}

function resetLoginSteps() {
    document.getElementById('step1').classList.add('active');
    document.getElementById('step2').classList.remove('active');
    document.getElementById('discordId').value = '';
    document.getElementById('verificationCode').value = '';
}

function goBack() {
    document.getElementById('step2').classList.remove('active');
    document.getElementById('step1').classList.add('active');
}

async function sendCode() {
    const discordId = document.getElementById('discordId').value;
    
    if (!discordId || discordId.length < 10) {
        showNotification('❌ الرجاء إدخال ID صحيح');
        return;
    }
    
    try {
        const response = await fetch('/api/send-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ discordId })
        });
        
        const data = await response.json();
        
        if (data.success) {
            document.getElementById('step1').classList.remove('active');
            document.getElementById('step2').classList.add('active');
            showNotification('✅ تم إرسال الرمز إلى حسابك');
        } else {
            showNotification('❌ ' + (data.error || 'حدث خطأ'));
        }
    } catch (error) {
        showNotification('❌ فشل الاتصال بالخادم');
    }
}

async function verifyCode() {
    const code = document.getElementById('verificationCode').value;
    const discordId = document.getElementById('discordId').value;
    
    if (!code || code.length !== 6) {
        showNotification('❌ الرجاء إدخال رمز صحيح');
        return;
    }
    
    try {
        const response = await fetch('/api/verify-code', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ discordId, code })
        });
        
        const data = await response.json();
        
        if (data.success) {
            currentUser = { id: discordId };
            localStorage.setItem('syd_user', JSON.stringify(currentUser));
            closeLoginModal();
            showNotification('✅ تم تسجيل الدخول بنجاح!');
        } else {
            showNotification('❌ ' + (data.error || 'الرمز غير صحيح'));
        }
    } catch (error) {
        showNotification('❌ فشل الاتصال بالخادم');
    }
}

// ===== إشعارات =====
function showNotification(message) {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// ===== إغلاق النوافذ =====
window.onclick = (event) => {
    const modal = document.getElementById('loginModal');
    if (event.target === modal) {
        closeLoginModal();
    }
};

// ===== تصدير الدوال للاستخدام في HTML =====
window.showPackages = showPackages;
window.showCars = showCars;
window.showAll = showAll;
window.openPurchaseModal = openPurchaseModal;
window.sendCode = sendCode;
window.verifyCode = verifyCode;
window.goBack = goBack;