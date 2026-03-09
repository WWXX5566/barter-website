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

// 状况颜色映射
const conditionColors = {
    new: '#10B981',
    'like-new': '#3B82F6',
    good: '#8B5CF6',
    fair: '#F59E0B',
    used: '#EF4444'
};

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    initData();
    renderItems();
    updateStats();
    initEventListeners();
    initUserPoints();
    
    // 动画效果
    animateCounter('total-items', getItems().length);
    animateCounter('total-users', 128);
    animateCounter('total-exchanges', 45);
});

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
    return getItems().filter(item => item.owner === 'current-user');
}

// 添加物品
function addItem(item) {
    const items = getItems();
    items.unshift(item); // 添加到前面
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
            
            // 更新active状态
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
    document.getElementById('login-btn').addEventListener('click', handleLogin);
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
    
    // 添加点击事件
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
    
    return `
        <div class="item-card">
            <div class="item-image-container">
                <img src="${item.image}" alt="${item.title}" class="item-image" onerror="this.src='https://picsum.photos/500/400?random=${item.id}'">
                <span class="item-category-badge">${categoryName}</span>
                <span class="item-condition-badge">${item.conditionText}</span>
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
    
    // 分类筛选
    if (categoryFilter !== 'all') {
        items = items.filter(item => item.category === categoryFilter);
    }
    
    // 积分筛选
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
    
    // 搜索筛选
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
    document.getElementById('modal-image').src = item.image;
    document.getElementById('modal-image').onerror = function() { this.src = 'https://picsum.photos/500/400?random=' + item.id; };
    document.getElementById('modal-title').textContent = item.title;
    document.getElementById('modal-category').textContent = categoryNames[item.category];
    document.getElementById('modal-condition').textContent = item.conditionText;
    document.getElementById('modal-location').textContent = '📍 ' + (item.location || '未知');
    document.getElementById('modal-points').textContent = item.points;
    document.getElementById('modal-description').textContent = item.description;
    
    // 存储当前物品ID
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
    
    // 检查文件大小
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
    
    const title = document.getElementById('item-title').value;
    const category = document.getElementById('item-category').value;
    const description = document.getElementById('item-description').value;
    const points = parseInt(document.getElementById('item-points').value);
    const condition = document.getElementById('item-condition').value;
    const location = document.getElementById('item-location').value;
    
    // 获取图片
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
        date: new Date().toISOString().split('T')[0],
        owner: 'current-user'
    };
    
    addItem(newItem);
    renderItems();
    updateStats();
    showToast('发布成功！', 'success');
    
    // 重置表单
    document.getElementById('post-form').reset();
    document.getElementById('image-preview').innerHTML = '';
    document.getElementById('image-preview').classList.remove('active');
    document.getElementById('upload-placeholder').style.display = 'flex';
    
    // 滚动到浏览区域
    document.getElementById('browse').scrollIntoView({ behavior: 'smooth' });
}

// 处理交换
function handleExchange() {
    const modal = document.getElementById('item-modal');
    const itemId = parseInt(modal.dataset.itemId);
    const items = getItems();
    const item = items.find(i => i.id === itemId);
    
    if (!item) return;
    
    // 检查积分
    const userPoints = getUserPoints();
    if (userPoints < item.points) {
        showToast('积分不足，请先发布物品获得积分！', 'error');
        return;
    }
    
    // 扣除积分
    subtractUserPoints(item.points);
    updateUserPoints();
    
    // 从列表中移除
    const updatedItems = items.filter(i => i.id !== itemId);
    localStorage.setItem('barter-items', JSON.stringify(updatedItems));
    
    closeAllModals();
    document.getElementById('success-modal').classList.add('active');
    renderItems();
    updateStats();
    showToast(`成功兑换物品：${item.title}`, 'success');
}

// 处理联系卖家
function handleContact() {
    const modal = document.getElementById('item-modal');
    const itemId = modal.dataset.itemId;
    
    showToast('已复制卖家联系方式到剪贴板！', 'success');
}

// 处理登录
function handleLogin() {
    showToast('登录功能开发中...', 'success');
}

// 用户积分相关
function initUserPoints() {
    if (!localStorage.getItem('user-points')) {
        localStorage.setItem('user-points', '100'); // 初始积分100
    }
    updateUserPoints();
}

function getUserPoints() {
    const points = localStorage.getItem('user-points');
    return points ? parseInt(points) : 100;
}

function updateUserPoints() {
    document.getElementById('user-points').textContent = getUserPoints();
}

function subtractUserPoints(points) {
    const current = getUserPoints();
    localStorage.setItem('user-points', (current - points).toString());
}

// 更新统计数据
function updateStats() {
    const items = getItems();
    document.getElementById('total-items').textContent = items.length;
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
});