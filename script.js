// 示例数据
const sampleItems = [
    {
        id: 1,
        title: "iPhone 11 128GB 黑色",
        description: "使用两年，电池健康度82%，外观有轻微划痕，功能完好，无拆修。",
        category: "electronics",
        condition: "good",
        conditionText: "八成新",
        points: 200,
        image: "https://images.unsplash.com/photo-1573920148248-f9deb788966a?w=500&h=400&fit=crop",
        location: "北京",
        date: "2024-03-01",
        owner: "user1"
    },
    {
        id: 2,
        title: "百年孤独 中文版",
        description: "加西亚·马尔克斯经典名著，书角轻微磨损，内容完整无缺页。",
        category: "books",
        condition: "good",
        conditionText: "八成新",
        points: 15,
        image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=500&h=400&fit=crop",
        location: "上海",
        date: "2024-02-28",
        owner: "user2"
    },
    {
        id: 3,
        title: "Nike Air Force 1 白色 42码",
        description: "穿了半年，鞋底磨损正常，鞋面干净，保真。",
        category: "clothing",
        condition: "like-new",
        conditionText: "九成新",
        points: 80,
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=400&fit=crop",
        location: "广州",
        date: "2024-02-25",
        owner: "user3"
    },
    {
        id: 4,
        title: "小米空气净化器 Pro H",
        description: "买了两年多，正常使用，滤芯还有一半，静音效果好。",
        category: "home",
        condition: "good",
        conditionText: "八成新",
        points: 120,
        image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=400&fit=crop",
        location: "深圳",
        date: "2024-02-20",
        owner: "user4"
    },
    {
        id: 5,
        title: "尤尼克斯羽毛球拍 天斧100ZZ",
        description: "正品，二线，拍框无塌陷，原装线还能用，想换个不同磅数。",
        category: "sports",
        condition: "like-new",
        conditionText: "九成新",
        points: 180,
        image: "https://images.unsplash.com/photo-1599901860188-993732859f71?w=500&h=400&fit=crop",
        location: "杭州",
        date: "2024-02-18",
        owner: "user5"
    },
    {
        id: 6,
        title: "乐高机械组 布加迪奇龙",
        description: "已拼好收藏一年，说明书盒子都在，无缺件，拼装完就一直展示着。",
        category: "toys",
        condition: "like-new",
        conditionText: "九成新",
        points: 300,
        image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=500&h=400&fit=crop",
        location: "成都",
        date: "2024-02-15",
        owner: "user6"
    }
];

// 分类名称映射
const categoryNames = {
    electronics: '电子产品',
    books: '书籍',
    clothing: '服装',
    home: '家居用品',
    sports: '运动户外',
    toys: '玩具',
    other: '其他'
};

// 用户系统
const UserSystem = {
    // 获取当前用户
    getCurrentUser() {
        const user = localStorage.getItem('barter-current-user');
        return user ? JSON.parse(user) : null;
    },
    
    // 获取所有用户
    getAllUsers() {
        const users = localStorage.getItem('barter-users');
        return users ? JSON.parse(users) : [];
    },
    
    // 注册新用户
    register(username, password, email) {
        const users = this.getAllUsers();
        
        // 检查用户名是否存在
        if (users.find(u => u.username === username)) {
            return { success: false, message: '用户名已存在' };
        }
        
        // 检查邮箱是否存在
        if (users.find(u => u.email === email)) {
            return { success: false, message: '邮箱已被注册' };
        }
        
        // 创建新用户
        const newUser = {
            id: Date.now(),
            username: username,
            password: this.hashPassword(password), // 简单哈希
            email: email,
            points: 100, // 初始积分
            avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${username}`,
            createdAt: new Date().toISOString()
        };
        
        users.push(newUser);
        localStorage.setItem('barter-users', JSON.stringify(users));
        
        // 自动登录
        const loginUser = { ...newUser };
        delete loginUser.password;
        localStorage.setItem('barter-current-user', JSON.stringify(loginUser));
        
        return { success: true, message: '注册成功', user: loginUser };
    },
    
    // 用户登录
    login(username, password) {
        const users = this.getAllUsers();
        const user = users.find(u => u.username === username && u.password === this.hashPassword(password));
        
        if (!user) {
            return { success: false, message: '用户名或密码错误' };
        }
        
        const loginUser = { ...user };
        delete loginUser.password;
        localStorage.setItem('barter-current-user', JSON.stringify(loginUser));
        
        return { success: true, message: '登录成功', user: loginUser };
    },
    
    // 用户登出
    logout() {
        localStorage.removeItem('barter-current-user');
        return { success: true, message: '已退出登录' };
    },
    
    // 检查是否已登录
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    },
    
    // 获取用户积分
    getUserPoints() {
        const user = this.getCurrentUser();
        return user ? user.points : 0;
    },
    
    // 更新用户积分
    updatePoints(points) {
        const user = this.getCurrentUser();
        if (!user) return false;
        
        const users = this.getAllUsers();
        const userIndex = users.findIndex(u => u.id === user.id);
        
        if (userIndex === -1) return false;
        
        users[userIndex].points = points;
        localStorage.setItem('barter-users', JSON.stringify(users));
        
        user.points = points;
        localStorage.setItem('barter-current-user', JSON.stringify(user));
        
        return true;
    },
    
    // 简单密码哈希
    hashPassword(password) {
        let hash = 0;
        for (let i = 0; i < password.length; i++) {
            const char = password.charCodeAt(i);
            hash = ((hash << 5) - hash) + char;
            hash = hash & hash;
        }
        return hash.toString(16);
    }
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initData();
    initUsers();
    renderItems();
    updateStats();
    initEventListeners();
    updateUserUI();
    
    // 动画效果
    animateCounter('total-items', getItems().length);
    animateCounter('total-users', UserSystem.getAllUsers().length);
    animateCounter('total-exchanges', 45);
});

// 初始化用户数据
function initUsers() {
    if (!localStorage.getItem('barter-users')) {
        // 添加一些示例用户
        const sampleUsers = [
            {
                id: 1,
                username: 'user1',
                password: UserSystem.hashPassword('123456'),
                email: 'user1@example.com',
                points: 150,
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user1',
                createdAt: '2024-01-01'
            },
            {
                id: 2,
                username: 'user2',
                password: UserSystem.hashPassword('123456'),
                email: 'user2@example.com',
                points: 80,
                avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user2',
                createdAt: '2024-01-15'
            }
        ];
        localStorage.setItem('barter-users', JSON.stringify(sampleUsers));
    }
}

// 初始化数据
function initData() {
    if (!localStorage.getItem('barter-items')) {
        localStorage.setItem('barter-items', JSON.stringify(sampleItems));
    }
}

// 获取所有物品
function getItems() {
    const items = localStorage.getItem('barter-items');
    return items ? JSON.parse(items) : [];
}

// 获取我的物品
function getMyItems() {
    const currentUser = UserSystem.getCurrentUser();
    if (!currentUser) return [];
    return getItems().filter(item => item.owner === currentUser.username);
}

// 添加物品
function addItem(item) {
    const items = getItems();
    const currentUser = UserSystem.getCurrentUser();
    item.owner = currentUser ? currentUser.username : 'guest';
    item.ownerId = currentUser ? currentUser.id : null;
    items.unshift(item);
    localStorage.setItem('barter-items', JSON.stringify(items));
}

// 初始化事件监听
function initEventListeners() {
    // 导航滚动效果
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
            
            document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // 发布表单提交
    document.getElementById('post-form').addEventListener('submit', handleSubmit);
    
    // 图片上传预览
    document.getElementById('item-image').addEventListener('change', handleImagePreview);
    
    // 筛选和搜索
    document.getElementById('category-filter').addEventListener('change', renderItems);
    document.getElementById('points-filter').addEventListener('change', renderItems);
    document.getElementById('search-input').addEventListener('input', renderItems);
    
    // 模态框关闭
    document.querySelectorAll('.modal-close').forEach(closeBtn => {
        closeBtn.addEventListener('click', function() {
            closeAllModals();
        });
    });
    
    // 点击模态框背景关闭
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeAllModals();
            }
        });
    });
    
    // 交换按钮
    document.getElementById('exchange-btn').addEventListener('click', handleExchange);
    
    // 联系卖家按钮
    document.getElementById('contact-btn').addEventListener('click', handleContact);
    
    // 登录按钮
    document.getElementById('login-btn').addEventListener('click', function() {
        if (UserSystem.isLoggedIn()) {
            // 已登录，显示登出选项
            showLogoutModal();
        } else {
            // 未登录，显示登录模态框
            openLoginModal();
        }
    });
    
    // 注册按钮
    document.getElementById('register-btn').addEventListener('click', function() {
        switchToRegister();
    });
    
    // 登录表单提交
    document.getElementById('login-form').addEventListener('submit', handleLoginSubmit);
    
    // 注册表单提交
    document.getElementById('register-form').addEventListener('submit', handleRegisterSubmit);
    
    // 已有账号登录链接
    document.getElementById('login-link').addEventListener('click', function() {
        switchToLogin();
    });
}

// 更新用户界面
function updateUserUI() {
    const user = UserSystem.getCurrentUser();
    const loginBtn = document.getElementById('login-btn');
    const userPointsEl = document.getElementById('user-points');
    
    if (user) {
        loginBtn.textContent = user.username;
        loginBtn.classList.add('logged-in');
        userPointsEl.textContent = user.points;
    } else {
        loginBtn.textContent = '登录';
        loginBtn.classList.remove('logged-in');
        userPointsEl.textContent = '0';
    }
}

// 打开登录模态框
function openLoginModal() {
    document.getElementById('auth-modal').classList.add('active');
    switchToLogin();
    document.body.style.overflow = 'hidden';
}

// 切换到登录表单
function switchToLogin() {
    document.getElementById('login-form').style.display = 'block';
    document.getElementById('register-form').style.display = 'none';
    document.getElementById('modal-title').textContent = '用户登录';
}

// 切换到注册表单
function switchToRegister() {
    document.getElementById('login-form').style.display = 'none';
    document.getElementById('register-form').style.display = 'block';
    document.getElementById('modal-title').textContent = '用户注册';
}

// 处理登录提交
function handleLoginSubmit(e) {
    e.preventDefault();
    
    const username = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;
    
    const result = UserSystem.login(username, password);
    
    if (result.success) {
        closeAllModals();
        updateUserUI();
        renderItems();
        showToast(`欢迎回来，${result.user.username}！`, 'success');
    } else {
        showToast(result.message, 'error');
    }
}

// 处理注册提交
function handleRegisterSubmit(e) {
    e.preventDefault();
    
    const username = document.getElementById('register-username').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;
    
    // 验证密码
    if (password !== confirmPassword) {
        showToast('两次输入的密码不一致', 'error');
        return;
    }
    
    // 验证密码长度
    if (password.length < 6) {
        showToast('密码长度至少6位', 'error');
        return;
    }
    
    const result = UserSystem.register(username, password, email);
    
    if (result.success) {
        closeAllModals();
        updateUserUI();
        renderItems();
        showToast(`注册成功！欢迎 ${result.user.username}，已获得100积分！`, 'success');
    } else {
        showToast(result.message, 'error');
    }
}

// 显示登出确认
function showLogoutModal() {
    if (confirm('确定要退出登录吗？')) {
        UserSystem.logout();
        updateUserUI();
        renderItems();
        showToast('已退出登录', 'success');
    }
}

// 渲染物品列表
function renderItems() {
    const items = getFilteredItems();
    const container = document.getElementById('items-grid');
    
    if (items.length === 0) {
        container.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <div class="empty-state-icon">📦</div>
                <h3>暂无物品</h3>
                <p>当前没有符合条件的物品，快去发布第一个吧！</p>
            </div>
        `;
        return;
    }
    
    container.innerHTML = items.map(item => createItemCard(item)).join('');
    
    container.querySelectorAll('.item-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            openItemModal(items[index]);
        });
    });
    
    // 渲染我的物品
    const myItemsContainer = document.getElementById('my-items-grid');
    const myItems = getMyItems();
    
    if (myItems.length === 0) {
        myItemsContainer.innerHTML = `
            <div class="empty-state" style="grid-column: 1/-1;">
                <div class="empty-state-icon">📭</div>
                <h3>您还没有发布物品</h3>
                <p>点击上方"发布物品"开始发布你的闲置物品吧！</p>
            </div>
        `;
    } else {
        myItemsContainer.innerHTML = myItems.map(item => createItemCard(item)).join('');
        myItemsContainer.querySelectorAll('.item-card').forEach((card, index) => {
            card.addEventListener('click', () => {
                openItemModal(myItems[index]);
            });
        });
    }
}

// 创建物品卡片HTML
function createItemCard(item) {
    const categoryName = categoryNames[item.category];
    const currentUser = UserSystem.getCurrentUser();
    const isMyItem = currentUser && item.owner === currentUser.username;
    
    return `
        <div class="item-card">
            <div class="item-image-container">
                <img src="${item.image}" alt="${item.title}" class="item-image" onerror="this.src='https://picsum.photos/500/400?random=${item.id}'">
                <span class="item-category-badge">${categoryName}</span>
                <span class="item-condition-badge">${item.conditionText}</span>
                ${isMyItem ? '<span class="item-my-badge">我的</span>' : ''}
            </div>
            <div class="item-content">
                <h3 class="item-title">${item.title}</h3>
                <p class="item-description">${item.description}</p>
                <div class="item-footer">
                    <div class="item-points">
                        <span class="points-icon">💎</span>
                        ${item.points}
                    </div>
                    <div class="item-location">
                        <span>📍</span>
                        ${item.location || '未知'}
                    </div>
                </div>
                <div class="item-owner">
                    <span>发布者：</span>${item.owner}
                </div>
            </div>
        </div>
    `;
}

// 获取筛选后的物品
function getFilteredItems() {
    let items = getItems();
    const categoryFilter = document.getElementById('category-filter').value;
    const pointsFilter = document.getElementById('points-filter').value;
    const searchText = document.getElementById('search-input').value.toLowerCase();
    
    if (categoryFilter !== 'all') {
        items = items.filter(item => item.category === categoryFilter);
    }
    
    if (pointsFilter !== 'all') {
        switch (pointsFilter) {
            case '0-50':
                items = items.filter(item => item.points >= 0 && item.points <= 50);
                break;
            case '50-100':
                items = items.filter(item => item.points > 50 && item.points <= 100);
                break;
            case '100-200':
                items = items.filter(item => item.points > 100 && item.points <= 200);
                break;
            case '200+':
                items = items.filter(item => item.points > 200);
                break;
        }
    }
    
    if (searchText) {
        items = items.filter(item => 
            item.title.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText)
        );
    }
    
    return items;
}

// 打开物品详情模态框
function openItemModal(item) {
    const modal = document.getElementById('item-modal');
    const currentUser = UserSystem.getCurrentUser();
    const isMyItem = currentUser && item.owner === currentUser.username;
    
    document.getElementById('modal-image').src = item.image;
    document.getElementById('modal-image').onerror = function() { this.src = 'https://picsum.photos/500/400?random=' + item.id; };
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-category').textContent = categoryNames[item.category];
    document.getElementById('modal-condition').textContent = item.conditionText;
    document.getElementById('modal-location').textContent = '📍 ' + (item.location || '未知');
    document.getElementById('modal-points').textContent = item.points;
    document.getElementById('modal-description').textContent = item.description;
    
    // 显示/隐藏交换按钮
    const exchangeBtn = document.getElementById('exchange-btn');
    if (isMyItem) {
        exchangeBtn.style.display = 'none';
    } else {
        exchangeBtn.style.display = 'inline-flex';
    }
    
    modal.dataset.itemId = item.id;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 关闭所有模态框
function closeAllModals() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
    document.body.style.overflow = '';
}

// 关闭指定模态框
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
    document.body.style.overflow = '';
}

// 处理图片预览
function handleImagePreview(e) {
    const file = e.target.files[0];
    if (!file) return;
    
    if (file.size > 5 * 1024 * 1024) {
        showToast('图片不能超过5MB', 'error');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const preview = document.getElementById('image-preview');
        preview.innerHTML = `<img src="${e.target.result}" alt="预览">`;
        preview.classList.add('active');
        document.getElementById('upload-placeholder').style.display = 'none';
    };
    reader.readAsDataURL(file);
}

// 处理表单提交
function handleSubmit(e) {
    e.preventDefault();
    
    // 检查登录状态
    if (!UserSystem.isLoggedIn()) {
        showToast('请先登录后再发布物品', 'error');
        openLoginModal();
        return;
    }
    
    const title = document.getElementById('item-title').value;
    const category = document.getElementById('item-category').value;
    const description = document.getElementById('item-description').value;
    const points = parseInt(document.getElementById('item-points').value);
    const condition = document.getElementById('item-condition').value;
    const location = document.getElementById('item-location').value;
    
    const previewImg = document.querySelector('#image-preview img');
    const image = previewImg ? previewImg.src : 'https://picsum.photos/500/400?random=' + Date.now();
    
    const conditionText = {
        'new': '全新',
        'like-new': '九成新',
        'good': '八成新',
        'fair': '七成新',
        'used': '一般'
    };
    
    const newItem = {
        id: Date.now(),
        title: title,
        description: description,
        category: category,
        condition: condition,
        conditionText: conditionText[condition],
        points: points,
        image: image,
        location: location,
        date: new Date().toISOString().split('T')[0]
    };
    
    addItem(newItem);
    
    // 发布物品获得积分
    const currentUser = UserSystem.getCurrentUser();
    const newPoints = currentUser.points + 10; // 发布物品奖励10积分
    UserSystem.updatePoints(newPoints);
    updateUserUI();
    
    renderItems();
    updateStats();
    showToast('发布成功！获得10积分奖励！', 'success');
    
    document.getElementById('post-form').reset();
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('image-preview').classList.remove('active');
    document.getElementById('upload-placeholder').style.display = 'flex';
    
    document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
}

// 处理交换
function handleExchange() {
    // 检查登录状态
    if (!UserSystem.isLoggedIn()) {
        showToast('请先登录后再交换物品', 'error');
        closeAllModals();
        openLoginModal();
        return;
    }
    
    const modal = document.getElementById('item-modal');
    const itemId = parseInt(modal.dataset.itemId);
    const items = getItems();
    const item = items.find(i => i.id === itemId);
    
    if (!item) return;
    
    const currentUser = UserSystem.getCurrentUser();
    
    // 检查是否是自己的物品
    if (item.owner === currentUser.username) {
        showToast('不能交换自己的物品', 'error');
        return;
    }
    
    // 检查积分
    const userPoints = UserSystem.getUserPoints();
    if (userPoints < item.points) {
        showToast('积分不足，请先发布物品获得积分！', 'error');
        return;
    }
    
    // 扣除积分
    const newPoints = userPoints - item.points;
    UserSystem.updatePoints(newPoints);
    updateUserPointsDisplay();
    
    // 从列表中移除
    const updatedItems = items.filter(i => i.id !== itemId);
    localStorage.setItem('barter-items', JSON.stringify(updatedItems));
    
    closeAllModals();
    document.getElementById('success-modal').classList.add('active');
    renderItems();
    updateStats();
    showToast(`成功兑换物品：${item.title}`, 'success');
}

// 更新积分显示
function updateUserPointsDisplay() {
    const user = UserSystem.getCurrentUser();
    if (user) {
        document.getElementById('user-points').textContent = user.points;
    }
}

// 处理联系卖家
function handleContact() {
    // 检查登录状态
    if (!UserSystem.isLoggedIn()) {
        showToast('请先登录后联系卖家', 'error');
        closeAllModals();
        openLoginModal();
        return;
    }
    
    const modal = document.getElementById('item-modal');
    const itemId = parseInt(modal.dataset.itemId);
    const items = getItems();
    const item = items.find(i => i.id === itemId);
    
    if (item) {
        showToast(`已联系卖家 ${item.owner}，等待对方回复...`, 'success');
    }
}

// 用户积分相关（兼容旧代码）
function initUserPoints() {
    // 现在由UserSystem管理
}

function getUserPoints() {
    return UserSystem.getUserPoints();
}

function updateUserPoints() {
    updateUserPointsDisplay();
}

function subtractUserPoints(points) {
    const current = getUserPoints();
    UserSystem.updatePoints(current - points);
}

// 更新统计数据
function updateStats() {
    const items = getItems();
    document.getElementById('total-items').textContent = items.length;
    document.getElementById('total-users').textContent = UserSystem.getAllUsers().length;
}

// 显示Toast
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(20px)';
        toast.style.transition = 'opacity 0.3s, transform 0.3s';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 2500);
}

// 数字动画
function animateCounter(elementId, target) {
    const element = document.getElementById(elementId);
    const duration = 1000;
    const increment = target / (duration / 16);
    let current = 0;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

// 更新统计
window.addEventListener('storage', function() {
    renderItems();
    updateStats();
    updateUserUI();
});
