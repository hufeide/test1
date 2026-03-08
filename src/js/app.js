// 习惯追踪器应用

// ==================== 状态管理 ====================
let habits = [];

// ==================== 本地存储 ====================
function loadHabits() {
    const saved = localStorage.getItem('habits');
    if (saved) {
        habits = JSON.parse(saved);
    }
}

function saveHabits() {
    localStorage.setItem('habits', JSON.stringify(habits));
}

// ==================== 习惯 CRUD ====================
function generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function addHabit(name, category) {
    const habit = {
        id: generateId(),
        name: name,
        category: category, // 'good' or 'bad'
        createdAt: new Date().toISOString().split('T')[0],
        streak: 0,
        history: []
    };
    habits.push(habit);
    saveHabits();
    renderHabits();
    updateStats();
}

function deleteHabit(id) {
    habits = habits.filter(h => h.id !== id);
    saveHabits();
    renderHabits();
    updateStats();
}

function checkIn(id) {
    const habit = habits.find(h => h.id === id);
    if (!habit) return;

    const today = new Date().toISOString().split('T')[0];

    // 防止重复打卡
    if (habit.history.includes(today)) {
        alert('今天已经打卡过了！');
        return;
    }

    habit.history.push(today);
    habit.streak = calculateStreak(habit.history);

    saveHabits();
    renderHabits();
    updateStats();
}

// 计算连续天数
function calculateStreak(history) {
    if (history.length === 0) return 0;

    const sorted = [...history].sort((a, b) => new Date(b) - new Date(a));
    const today = new Date().toISOString().split('T')[0];
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];

    // 检查最近一次打卡是否是今天或昨天
    const lastCheckIn = sorted[0];
    if (lastCheckIn !== today && lastCheckIn !== yesterday) {
        return 0; // 中断了
    }

    let streak = 1;
    let currentDate = new Date(lastCheckIn);

    for (let i = 1; i < sorted.length; i++) {
        currentDate.setDate(currentDate.getDate() - 1);
        const expectedDate = currentDate.toISOString().split('T')[0];

        if (sorted[i] === expectedDate) {
            streak++;
        } else {
            break;
        }
    }

    return streak;
}

// ==================== 渲染 ====================
function renderHabits() {
    const goodHabitsEl = document.getElementById('goodHabits');
    const badHabitsEl = document.getElementById('badHabits');

    const goodHabits = habits.filter(h => h.category === 'good');
    const badHabits = habits.filter(h => h.category === 'bad');

    // 渲染好习惯
    if (goodHabits.length === 0) {
        goodHabitsEl.innerHTML = '<p class="empty-message">暂无好习惯，点击「添加新习惯」开始吧！</p>';
    } else {
        goodHabitsEl.innerHTML = goodHabits.map(habit => renderHabitCard(habit)).join('');
        attachEventListeners();
    }

    // 渲染坏习惯
    if (badHabits.length === 0) {
        badHabitsEl.innerHTML = '<p class="empty-message">暂无坏习惯</p>';
    } else {
        badHabitsEl.innerHTML = badHabits.map(habit => renderHabitCard(habit)).join('');
        attachEventListeners();
    }
}

function renderHabitCard(habit) {
    const today = new Date().toISOString().split('T')[0];
    const isCheckedInToday = habit.history.includes(today);
    const streakText = habit.streak > 0 ? `🔥连续 ${habit.streak}天` : '还未开始';

    return `
        <div class="habit-card" data-id="${habit.id}">
            <div class="habit-info">
                <div class="habit-name">${escapeHtml(habit.name)}</div>
                <div class="habit-stats"><span class="streak">${streakText}</span></div>
            </div>
            <div class="habit-actions">
                <button class="btn btn-small btn-checkin ${isCheckedInToday ? 'disabled' : ''}"
                        data-id="${habit.id}"
                        ${isCheckedInToday ? 'disabled' : ''}>
                    ${isCheckedInToday ? '已打卡' : '打卡'}
                </button>
                <button class="btn btn-small btn-delete" data-id="${habit.id}">删除</button>
            </div>
        </div>
    `;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function attachEventListeners() {
    // 打卡按钮
    document.querySelectorAll('.btn-checkin').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.dataset.id;
            if (!this.disabled) {
                checkIn(id);
            }
        });
    });

    // 删除按钮
    document.querySelectorAll('.btn-delete').forEach(btn => {
        btn.addEventListener('click', function() {
            const id = this.dataset.id;
            const habit = habits.find(h => h.id === id);
            if (habit && confirm(`确定要删除习惯「${habit.name}」吗？`)) {
                deleteHabit(id);
            }
        });
    });
}

// ==================== 统计 ====================
function updateStats() {
    const statsDisplay = document.getElementById('statsDisplay');

    if (habits.length === 0) {
        statsDisplay.innerHTML = '<p class="empty-message">暂无数据</p>';
        return;
    }

    // 计算本月数据
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();

    const thisMonthHabits = habits.filter(h => {
        const date = new Date(h.createdAt);
        return date.getFullYear() === year && date.getMonth() === month;
    });

    // 计算总打卡次数和完成率
    let totalCheckIns = 0;
    let totalPossible = 0;

    habits.forEach(habit => {
        habit.history.forEach(date => {
            const d = new Date(date);
            if (d.getFullYear() === year && d.getMonth() === month) {
                totalCheckIns++;
            }
        });
    });

    // 计算本月总天数
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const totalHabitsCount = habits.length;
    totalPossible = daysInMonth * totalHabitsCount;

    const completionRate = totalPossible > 0 ? Math.round((totalCheckIns / totalPossible) * 100) : 0;
    const totalStreak = habits.reduce((sum, h) => sum + h.streak, 0);

    statsDisplay.innerHTML = `
        <div class="stat-item">
            <div class="stat-value">${habits.length}</div>
            <div class="stat-label">总习惯数</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">${completionRate}%</div>
            <div class="stat-label">本月完成率</div>
        </div>
        <div class="stat-item">
            <div class="stat-value">${totalStreak}</div>
            <div class="stat-label">总连续天数</div>
        </div>
    `;
}

// ==================== 弹窗控制 ====================
function initModal() {
    const modal = document.getElementById('addModal');
    const showBtn = document.getElementById('showAddModal');
    const closeBtn = document.querySelector('.close');

    showBtn.addEventListener('click', () => {
        modal.classList.add('active');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // 表单提交
    document.getElementById('addHabitForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('habitName').value.trim();
        const category = document.getElementById('habitCategory').value;

        if (name) {
            addHabit(name, category);
            this.reset();
            modal.classList.remove('active');
        }
    });
}

// ==================== 初始化 ====================
function init() {
    loadHabits();
    initModal();
    renderHabits();
    updateStats();
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', init);