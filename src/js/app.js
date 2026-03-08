/**
 * 后室迷宫探索器 - Level 0
 * 使用 DFS 回溯算法生成迷宫
 */

// 配置
const CONFIG = {
    ROWS: 10,
    COLS: 10,
    ROOM_SIZE: 40,
    WALL: 'wall',
    ROOM: 'room',
    ENTITY: 'entity',
    EXIT: 'exit',
    ITEM: 'item',
    MARKED: 'marked'
};

// 状态
let maze = [];
let markedRooms = new Set();
let zoomLevel = 1;
let isDragging = false;
let startX, startY, translateX = 0, translateY = 0;

// DOM 元素
const mazeElement = document.getElementById('maze');
const roomInfoElement = document.getElementById('roomInfo');
const regenerateBtn = document.getElementById('regenerateBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomLevelElement = document.getElementById('zoomLevel');
const mapWrapper = document.querySelector('.map-wrapper');

/**
 * 初始化迷宫
 */
function initMaze() {
    generateMaze();
    renderMaze();
    updateRoomInfo('点击房间查看详情');
}

/**
 * 使用 DFS 回溯算法生成迷宫
 */
function generateMaze() {
    // 初始化所有房间为墙壁
    maze = [];
    for (let i = 0; i < CONFIG.ROWS; i++) {
        maze[i] = [];
        for (let j = 0; j < CONFIG.COLS; j++) {
            maze[i][j] = {
                type: CONFIG.WALL,
                visited: false,
                row: i,
                col: j
            };
        }
    }

    // 从 (0, 0) 开始 DFS
    const stack = [];
    const startRow = 0;
    const startCol = 0;

    maze[startRow][startCol].type = CONFIG.ROOM;
    maze[startRow][startCol].visited = true;
    stack.push({ row: startRow, col: startCol });

    while (stack.length > 0) {
        const current = stack[stack.length - 1];
        const neighbors = getUnvisitedNeighbors(current.row, current.col);

        if (neighbors.length > 0) {
            // 选择随机邻居
            const next = neighbors[Math.floor(Math.random() * neighbors.length)];

            // 移除中间墙壁，打通房间
            maze[next.row][next.col].type = CONFIG.ROOM;
            maze[next.row][next.col].visited = true;

            // 标记中间为房间（打通墙壁）
            const midRow = current.row + (next.row - current.row) / 2;
            const midCol = current.col + (next.col - current.col) / 2;
            maze[midRow][midCol].type = CONFIG.ROOM;

            stack.push({ row: next.row, col: next.col });
        } else {
            stack.pop();
        }
    }

    // 添加一些额外的通路，让迷宫不那么完美
    addExtraPassages();

    // 随机放置特殊元素
    placeSpecialElements();
}

/**
 * 获取未访问的邻居（隔一个位置）
 */
function getUnvisitedNeighbors(row, col) {
    const neighbors = [];
    const directions = [
        { dr: -2, dc: 0 },  // 上
        { dr: 2, dc: 0 },   // 下
        { dr: 0, dc: -2 },  // 左
        { dr: 0, dc: 2 }    // 右
    ];

    for (const { dr, dc } of directions) {
        const newRow = row + dr;
        const newCol = col + dc;

        if (newRow >= 0 && newRow < CONFIG.ROWS &&
            newCol >= 0 && newCol < CONFIG.COLS &&
            !maze[newRow][newCol].visited) {
            neighbors.push({ row: newRow, col: newCol });
        }
    }

    return neighbors;
}

/**
 * 添加额外的通路，让迷宫更有趣
 */
function addExtraPassages() {
    const extraPassages = Math.floor((CONFIG.ROWS * CONFIG.COLS) * 0.1);

    for (let i = 0; i < extraPassages; i++) {
        const row = Math.floor(Math.random() * CONFIG.ROWS);
        const col = Math.floor(Math.random() * CONFIG.COLS);

        if (maze[row][col].type === CONFIG.WALL) {
            // 检查是否会使迷宫连通
            const neighbors = getRoomNeighbors(row, col);
            if (neighbors.length >= 2) {
                maze[row][col].type = CONFIG.ROOM;
            }
        }
    }
}

/**
 * 获取周围的房间邻居
 */
function getRoomNeighbors(row, col) {
    const neighbors = [];
    const directions = [
        { dr: -1, dc: 0 },
        { dr: 1, dc: 0 },
        { dr: 0, dc: -1 },
        { dr: 0, dc: 1 }
    ];

    for (const { dr, dc } of directions) {
        const newRow = row + dr;
        const newCol = col + dc;

        if (newRow >= 0 && newRow < CONFIG.ROWS &&
            newCol >= 0 && newCol < CONFIG.COLS &&
            maze[newRow][newCol].type === CONFIG.ROOM) {
            neighbors.push({ row: newRow, col: newCol });
        }
    }

    return neighbors;
}

/**
 * 随机放置特殊元素
 */
function placeSpecialElements() {
    const rooms = [];

    // 收集所有房间
    for (let i = 0; i < CONFIG.ROWS; i++) {
        for (let j = 0; j < CONFIG.COLS; j++) {
            if (maze[i][j].type === CONFIG.ROOM) {
                rooms.push({ row: i, col: j });
            }
        }
    }

    // 打乱数组
    shuffleArray(rooms);

    // 放置实体（约 5%）
    const entityCount = Math.floor(rooms.length * 0.05);
    for (let i = 0; i < entityCount; i++) {
        if (rooms[i]) {
            maze[rooms[i].row][rooms[i].col].type = CONFIG.ENTITY;
        }
    }

    // 放置安全出口（1-2 个）
    const exitCount = Math.min(2, Math.floor(rooms.length * 0.02));
    for (let i = entityCount; i < entityCount + exitCount; i++) {
        if (rooms[i]) {
            maze[rooms[i].row][rooms[i].col].type = CONFIG.EXIT;
        }
    }

    // 放置物品（约 8%）
    const itemCount = Math.floor(rooms.length * 0.08);
    for (let i = entityCount + exitCount; i < entityCount + exitCount + itemCount; i++) {
        if (rooms[i]) {
            maze[rooms[i].row][rooms[i].col].type = CONFIG.ITEM;
        }
    }
}

/**
 * Fisher-Yates 洗牌算法
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

/**
 * 渲染迷宫
 */
function renderMaze() {
    mazeElement.innerHTML = '';

    for (let i = 0; i < CONFIG.ROWS; i++) {
        for (let j = 0; j < CONFIG.COLS; j++) {
            const room = maze[i][j];
            const div = document.createElement('div');
            div.className = `room ${room.type}`;
            div.dataset.row = i;
            div.dataset.col = j;

            // 如果是已标记的房间
            if (markedRooms.has(`${i},${j}`)) {
                div.classList.add(CONFIG.MARKED);
            }

            // 添加点击事件
            div.addEventListener('click', () => handleRoomClick(i, j));

            // 添加悬停事件
            div.addEventListener('mouseenter', () => handleRoomHover(i, j));

            mazeElement.appendChild(div);
        }
    }
}

/**
 * 处理房间点击
 */
function handleRoomClick(row, col) {
    const key = `${row},${col}`;
    const room = maze[row][col];

    if (markedRooms.has(key)) {
        markedRooms.delete(key);
        roomElement = getRoomElement(row, col);
        if (roomElement) roomElement.classList.remove(CONFIG.MARKED);
    } else {
        markedRooms.add(key);
        roomElement = getRoomElement(row, col);
        if (roomElement) roomElement.classList.add(CONFIG.MARKED);
    }

    updateRoomInfo(getRoomDescription(row, col));
}

/**
 * 处理房间悬停
 */
function handleRoomHover(row, col) {
    const room = maze[row][col];
    if (room.type !== CONFIG.WALL) {
        updateRoomInfo(getRoomDescription(row, col));
    }
}

/**
 * 获取房间描述
 */
function getRoomDescription(row, col) {
    const room = maze[row][col];

    if (room.type === CONFIG.WALL) {
        return `位置：(${row}, ${col}) - 墙壁`;
    }

    let desc = `位置：(${row}, ${col}) - `;

    switch (room.type) {
        case CONFIG.ROOM:
            desc += '普通房间';
            break;
        case CONFIG.ENTITY:
            desc += '⚠️ 有实体！小心！';
            break;
        case CONFIG.EXIT:
            desc += '🚪 安全出口';
            break;
        case CONFIG.ITEM:
            desc += '📦 发现物品（可能是杏仁水）';
            break;
    }

    return desc;
}

/**
 * 获取房间元素
 */
function getRoomElement(row, col) {
    return document.querySelector(`.room[data-row="${row}"][data-col="${col}"]`);
}

/**
 * 更新房间信息
 */
function updateRoomInfo(text) {
    roomInfoElement.textContent = text;
}

/**
 * 更新缩放级别
 */
function updateZoom() {
    mapWrapper.style.transform = `translate(${translateX}px, ${translateY}px) scale(${zoomLevel})`;
    zoomLevelElement.textContent = `${Math.round(zoomLevel * 100)}%`;
}

/**
 * 拖拽功能
 */
const mapContainer = document.querySelector('.map-container');

mapContainer.addEventListener('mousedown', (e) => {
    if (e.target.closest('.room')) {
        isDragging = true;
        startX = e.clientX - translateX;
        startY = e.clientY - translateY;
        mapContainer.style.cursor = 'grabbing';
    }
});

document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    e.preventDefault();
    translateX = e.clientX - startX;
    translateY = e.clientY - startY;
    updateZoom();
});

document.addEventListener('mouseup', () => {
    isDragging = false;
    mapContainer.style.cursor = 'grab';
});

// 滚轮缩放
mapContainer.addEventListener('wheel', (e) => {
    e.preventDefault();

    const delta = e.deltaY > 0 ? -0.1 : 0.1;
    const newZoom = zoomLevel + delta;

    // 限制缩放范围
    if (newZoom >= 0.5 && newZoom <= 3) {
        zoomLevel = newZoom;
        updateZoom();
    }
});

// 按钮事件
regenerateBtn.addEventListener('click', () => {
    markedRooms.clear();
    translateX = 0;
    translateY = 0;
    zoomLevel = 1;
    updateZoom();
    initMaze();
});

zoomInBtn.addEventListener('click', () => {
    if (zoomLevel < 3) {
        zoomLevel += 0.1;
        updateZoom();
    }
});

zoomOutBtn.addEventListener('click', () => {
    if (zoomLevel > 0.5) {
        zoomLevel -= 0.1;
        updateZoom();
    }
});

// 初始化
mapContainer.style.cursor = 'grab';
initMaze();