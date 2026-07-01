// ============================================================
// 1. 展品数据（模拟宁夏科技馆力学展品）
// ============================================================
const exhibitsData = [
    {
        id: 'newton',
        name: '⚖️ 牛顿摆',
        principle: '能量守恒与动量守恒：当一端小球撞击时，能量通过碰撞传递到另一端，中间小球保持静止。',
        inquiry: {
            observe: '🔍 观察：你看到几个小球在动？其他小球有什么变化？',
            question: '❓ 提问：为什么中间的小球不动，只有两端的小球在摆动？',
            hypothesis: '💡 假设：如果换成不同质量的小球，现象会一样吗？',
            verify: '✅ 验证：点击下方模拟按钮，改变小球质量，观察变化！'
        }
    },
    {
        id: 'lever',
        name: '📐 杠杆原理',
        principle: '杠杆平衡条件：动力 × 动力臂 = 阻力 × 阻力臂。改变力臂长度或力的大小可以平衡杠杆。',
        inquiry: {
            observe: '🔍 观察：杠杆在什么条件下保持平衡？',
            question: '❓ 提问：为什么距离支点越远，需要的力就越小？',
            hypothesis: '💡 假设：如果两边挂的钩码数量相同，杠杆一定平衡吗？',
            verify: '✅ 验证：点击下方模拟按钮，调整钩码位置，观察杠杆变化！'
        }
    },
    {
        id: 'roller',
        name: '🌀 滚球过轨道',
        principle: '重力势能与动能转化：小球从高处滚下，势能转化为动能，速度越来越快。',
        inquiry: {
            observe: '🔍 观察：小球在轨道上不同位置的速度有什么变化？',
            question: '❓ 提问：为什么小球从越高处滚下，到达底部的速度越快？',
            hypothesis: '💡 假设：如果轨道的坡度更缓，小球到达底部的时间会怎样？',
            verify: '✅ 验证：点击下方模拟按钮，改变起始高度，观察速度变化！'
        }
    },
    {
        id: 'gyroscope',
        name: '🔄 陀螺仪',
        principle: '角动量守恒：高速旋转的陀螺在受到外力时，会保持其旋转轴方向不变（进动现象）。',
        inquiry: {
            observe: '🔍 观察：陀螺旋转时，它的轴指向哪个方向？',
            question: '❓ 提问：为什么陀螺不会倒下来？',
            hypothesis: '💡 假设：如果陀螺旋转速度变慢，会发生什么？',
            verify: '✅ 验证：点击下方模拟按钮，改变旋转速度，观察陀螺稳定性！'
        }
    }
];

// ============================================================
// 2. 状态管理
// ============================================================
let currentExhibit = null;          // 当前选中的展品
let inquiryStep = 0;              // 0=未开始, 1=观察, 2=提问, 3=假设, 4=验证
const stepKeys = ['observe', 'question', 'hypothesis', 'verify'];
const stepLabels = ['👀 观察', '❓ 提问', '💡 假设', '✅ 验证'];

// ============================================================
// 3. DOM 引用
// ============================================================
const exhibitListEl = document.getElementById('exhibit-list');
const exhibitNameEl = document.getElementById('exhibit-name');
const exhibitPrincipleEl = document.getElementById('exhibit-principle');
const exhibitSimulationEl = document.getElementById('exhibit-simulation');
const stepDescEl = document.getElementById('step-description');
const actionBtn = document.getElementById('action-btn');
const chatLogEl = document.getElementById('chat-log');

// ============================================================
// 4. 渲染展品列表
// ============================================================
function renderExhibitList() {
    exhibitListEl.innerHTML = '';
    exhibitsData.forEach(ex => {
        const div = document.createElement('div');
        div.className = 'exhibit-item';
        div.dataset.id = ex.id;
        div.innerHTML = `<span class="emoji">${ex.name.split(' ')[0]}</span> ${ex.name}`;
        div.addEventListener('click', () => selectExhibit(ex.id));
        exhibitListEl.appendChild(div);
    });
}

// ============================================================
// 5. 选择展品
// ============================================================
function selectExhibit(id) {
    const ex = exhibitsData.find(e => e.id === id);
    if (!ex) return;

    currentExhibit = ex;
    inquiryStep = 0;   // 重置探究进度

    // 高亮列表
    document.querySelectorAll('.exhibit-item').forEach(el => {
        el.classList.toggle('active', el.dataset.id === id);
    });

    // 更新详情
    exhibitNameEl.textContent = ex.name;
    exhibitPrincipleEl.textContent = `📖 ${ex.principle}`;

    // 重置模拟区
    exhibitSimulationEl.innerHTML = `<span style="color:#94a3b8;">点击「开始探究」后，这里会出现模拟互动</span>`;

    // 重置探究引导
    stepDescEl.textContent = '✅ 已选择展品，点击「开始探究」按钮，智能体将引导你一步步探究！';
    actionBtn.textContent = '🚀 开始探究';
    actionBtn.disabled = false;

    // 清空并重置对话
    chatLogEl.innerHTML = `
        <div class="chat-message system">👋 你选择了「${ex.name}」。点击「开始探究」，我来引导你！</div>
    `;
}

// ============================================================
// 6. 探究式学习智能体核心逻辑
// ============================================================
function startInquiry() {
    if (!currentExhibit) return;

    // 如果已经完成全部4步，重新开始
    if (inquiryStep >= 4) {
        inquiryStep = 0;
        actionBtn.textContent = '🚀 重新探究';
        chatLogEl.innerHTML += `<div class="chat-message system">🔄 重新开始探究「${currentExhibit.name}」</div>`;
    }

    const ex = currentExhibit;
    const stepKey = stepKeys[inquiryStep];
    const stepLabel = stepLabels[inquiryStep];

    if (!stepKey) return;

    // 获取当前步骤的引导语
    const guideText = ex.inquiry[stepKey];

    // 更新引导区
    stepDescEl.textContent = `${stepLabel} ${guideText}`;

    // 更新对话记录
    chatLogEl.innerHTML += `<div class="chat-message system">🤖 ${stepLabel} ${guideText}</div>`;

    // 如果进入验证步骤，展示模拟互动
    if (stepKey === 'verify') {
        showSimulation(ex.id);
    } else {
        // 非验证步骤，清空模拟区（或显示提示）
        exhibitSimulationEl.innerHTML = `<span style="color:#94a3b8;">💡 继续探究，进入「验证」步骤时会显示模拟互动</span>`;
    }

    // 进入下一步
    inquiryStep++;

    // 如果已完成所有步骤
    if (inquiryStep >= 4) {
        actionBtn.textContent = '🔁 重新探究';
        chatLogEl.innerHTML += `<div class="chat-message system">🎉 太棒了！你完成了「${ex.name}」的完整探究流程！点击「重新探究」再来一次。</div>`;
    } else {
        actionBtn.textContent = `➡️ 下一步 (${inquiryStep + 1}/4)`;
    }

    // 滚动对话区到底部
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

// ============================================================
// 7. 模拟互动（根据不同展品）
// ============================================================
function showSimulation(exhibitId) {
    let html = '';

    switch (exhibitId) {
        case 'newton':
            html = `
                <button class="sim-btn" onclick="simNewton()">🔨 撞击小球</button>
                <button class="sim-btn" onclick="simNewton('heavy')">🏋️ 换重球</button>
                <div id="sim-result" class="sim-result">点击按钮观察现象</div>
            `;
            break;
        case 'lever':
            html = `
                <button class="sim-btn" onclick="simLever('left')">⬅️ 左移重物</button>
                <button class="sim-btn" onclick="simLever('right')">➡️ 右移重物</button>
                <div id="sim-result" class="sim-result">点击按钮观察杠杆</div>
            `;
            break;
        case 'roller':
            html = `
                <button class="sim-btn" onclick="simRoller('low')">📉 低处释放</button>
                <button class="sim-btn" onclick="simRoller('high')">📈 高处释放</button>
                <div id="sim-result" class="sim-result">点击按钮观察速度</div>
            `;
            break;
        case 'gyroscope':
            html = `
                <button class="sim-btn" onclick="simGyro('fast')">⚡ 高速旋转</button>
                <button class="sim-btn" onclick="simGyro('slow')">🐢 低速旋转</button>
                <div id="sim-result" class="sim-result">点击按钮观察陀螺</div>
            `;
            break;
        default:
            html = `<span style="color:#94a3b8;">模拟功能开发中...</span>`;
    }

    exhibitSimulationEl.innerHTML = html;
}

// ============================================================
// 8. 各展品模拟函数
// ============================================================

// 牛顿摆模拟
function simNewton(type) {
    const result = document.getElementById('sim-result');
    if (!result) return;
    if (type === 'heavy') {
        result.textContent = '⚡ 重球撞击：动能更大，摆动幅度更高！能量守恒依然成立。';
    } else {
        result.textContent = '🔨 小球撞击：能量通过碰撞传递，两端小球摆动，中间静止。';
    }
    // 记录到对话
    chatLogEl.innerHTML += `<div class="chat-message user">🧪 我点击了模拟：${result.textContent}</div>`;
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

// 杠杆模拟
function simLever(direction) {
    const result = document.getElementById('sim-result');
    if (!result) return;
    if (direction === 'left') {
        result.textContent = '⬅️ 左侧力臂变长 → 左侧下沉，杠杆向右倾斜。';
    } else {
        result.textContent = '➡️ 右侧力臂变长 → 右侧下沉，杠杆向左倾斜。';
    }
    chatLogEl.innerHTML += `<div class="chat-message user">🧪 我点击了模拟：${result.textContent}</div>`;
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

// 滚球模拟
function simRoller(height) {
    const result = document.getElementById('sim-result');
    if (!result) return;
    if (height === 'low') {
        result.textContent = '📉 低处释放：势能较小，到达底部速度较慢。';
    } else {
        result.textContent = '📈 高处释放：势能较大，到达底部速度更快！';
    }
    chatLogEl.innerHTML += `<div class="chat-message user">🧪 我点击了模拟：${result.textContent}</div>`;
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

// 陀螺模拟
function simGyro(speed) {
    const result = document.getElementById('sim-result');
    if (!result) return;
    if (speed === 'fast') {
        result.textContent = '⚡ 高速旋转：陀螺稳定直立，几乎不倾倒！角动量很大。';
    } else {
        result.textContent = '🐢 低速旋转：陀螺开始摇晃，角动量不足以维持稳定。';
    }
    chatLogEl.innerHTML += `<div class="chat-message user">🧪 我点击了模拟：${result.textContent}</div>`;
    chatLogEl.scrollTop = chatLogEl.scrollHeight;
}

// ============================================================
// 9. 绑定事件 + 初始化
// ============================================================
actionBtn.addEventListener('click', startInquiry);

// 页面加载时渲染
renderExhibitList();

// 默认选中第一个展品
if (exhibitsData.length > 0) {
    selectExhibit(exhibitsData[0].id);
}