/**
 * 称骨算命商业系统 - 前端应用
 * 部署到Vercel
 */

// 配置
const CONFIG = {
    API_BASE: 'YOUR_RAILWAY_BACKEND_URL', // 替换为你的Railway后端URL
    AD_DURATION: 15, // 广告时长（秒）
    BASIC_PRICE: 9.9,
    PREMIUM_PRICE: 29.9
};

// 状态管理
let state = {
    user: null,
    currentSession: null,
    currentResult: null,
    adTimer: null,
    remainingAdTime: CONFIG.AD_DURATION,
    paymentOrderId: null
};

// DOM元素
const elements = {
    loading: document.getElementById('loading'),
    toast: document.getElementById('toast'),
    authBtn: document.getElementById('authBtn'),
    userInfo: document.getElementById('userInfo'),
    userName: document.getElementById('userName'),
    authModal: document.getElementById('authModal'),
    paymentModal: document.getElementById('paymentModal'),
    adModal: document.getElementById('adModal')
};

// 初始化
document.addEventListener('DOMContentLoaded', function () {
    initApp();
});

// 应用初始化
async function initApp() {
    hideLoading();

    // 初始化年份选择
    initYearSelect();

    // 初始化日期选择
    updateDaySelect();

    // 检查登录状态
    await checkAuth();

    // 绑定事件
    bindEvents();

    // 显示欢迎消息
    showToast('欢迎使用称骨算命系统！', 'success');
}

// 绑定事件
function bindEvents() {
    // 月份变化时更新日期
    document.getElementById('birthMonth').addEventListener('change', updateDaySelect);

    // 认证标签切换
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.addEventListener('click', function () {
            const tabName = this.dataset.tab;
            switchAuthTab(tabName);
        });
    });

    // 性别选择
    document.querySelectorAll('.gender-option').forEach(option => {
        option.addEventListener('click', function () {
            document.querySelectorAll('.gender-option').forEach(opt => {
                opt.classList.remove('active');
            });
            this.classList.add('active');
        });
    });

    // 支付方式选择
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', function () {
            document.querySelectorAll('.payment-method').forEach(m => {
                m.classList.remove('active');
            });
            this.classList.add('active');
        });
    });
}

// 初始化年份选择
function initYearSelect() {
    const yearSelect = document.getElementById('birthYear');
    const currentYear = new Date().getFullYear();
    const startYear = 1900;

    for (let year = currentYear; year >= startYear; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = `${year}年`;
        yearSelect.appendChild(option);
    }

    // 默认选择2000年
    yearSelect.value = 2000;
}

// 更新日期选择
function updateDaySelect() {
    const month = parseInt(document.getElementById('birthMonth').value);
    const daySelect = document.getElementById('birthDay');

    // 清空现有选项
    daySelect.innerHTML = '';

    // 计算当月天数
    let days = 31;
    if (month === 2) {
        days = 28; // 简化为28天
    } else if ([4, 6, 9, 11].includes(month)) {
        days = 30;
    }

    // 添加日期选项
    for (let day = 1; day <= days; day++) {
        const option = document.createElement('option');
        option.value = day;
        option.textContent = `${day}日`;
        daySelect.appendChild(option);
    }
}

// 检查认证状态
async function checkAuth() {
    const token = localStorage.getItem('fortune_token');
    if (token) {
        // 这里可以调用API验证token有效性
        const userData = JSON.parse(localStorage.getItem('fortune_user') || '{}');
        if (userData.username) {
            state.user = userData;
            updateUserUI();
        }
    }
}

// 更新用户界面
function updateUserUI() {
    if (state.user) {
        elements.authBtn.style.display = 'none';
        elements.userInfo.style.display = 'flex';
        elements.userName.textContent = state.user.username;
    } else {
        elements.authBtn.style.display = 'block';
        elements.userInfo.style.display = 'none';
    }
}

// 切换认证标签
function switchAuthTab(tabName) {
    document.querySelectorAll('.tab-btn').forEach(tab => {
        tab.classList.remove('active');
    });

    document.querySelectorAll('.auth-form').forEach(form => {
        form.style.display = 'none';
    });

    document.querySelector(`.tab-btn[data-tab="${tabName}"]`).classList.add('active');
    document.getElementById(`${tabName}Form`).style.display = 'flex';
}

// 打开模态框
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
}

// 关闭模态框
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.remove('show');
    document.body.style.overflow = 'auto';
}

// 显示消息
function showToast(message, type = 'info') {
    const toast = elements.toast;
    toast.textContent = message;

    // 设置样式
    const colors = {
        success: '#4CAF50',
        error: '#f44336',
        warning: '#FF9800',
        info: '#2196F3'
    };

    toast.style.borderLeftColor = colors[type] || colors.info;
    toast.classList.add('show');

    // 3秒后隐藏
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// 显示加载
function showLoading() {
    elements.loading.style.display = 'flex';
}

// 隐藏加载
function hideLoading() {
    elements.loading.style.display = 'none';
}

// 登录
async function login() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!username || !password) {
        showToast('请输入用户名和密码', 'error');
        return;
    }

    showLoading();

    try {
        // 模拟登录API调用
        // 实际应该调用: ${CONFIG.API_BASE}/api/user/login
        setTimeout(() => {
            const userData = {
                id: 'user_' + Date.now(),
                username: username,
                token: 'token_' + Date.now(),
                is_premium: false
            };

            // 保存到本地存储
            localStorage.setItem('fortune_token', userData.token);
            localStorage.setItem('fortune_user', JSON.stringify(userData));

            // 更新状态
            state.user = userData;
            updateUserUI();

            // 关闭模态框
            closeModal('authModal');

            // 清空表单
            document.getElementById('loginUsername').value = '';
            document.getElementById('loginPassword').value = '';

            showToast('登录成功！', 'success');
            hideLoading();
        }, 1000);

    } catch (error) {
        showToast('登录失败，请重试', 'error');
        hideLoading();
    }
}

// 注册
async function register() {
    const username = document.getElementById('regUsername').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const confirm = document.getElementById('regConfirm').value.trim();

    if (!username || !password || !confirm) {
        showToast('请填写所有必填项', 'error');
        return;
    }

    if (password.length < 6) {
        showToast('密码需至少6位', 'error');
        return;
    }

    if (password !== confirm) {
        showToast('两次输入的密码不一致', 'error');
        return;
    }

    showLoading();

    try {
        // 模拟注册API调用
        setTimeout(() => {
            const userData = {
                id: 'user_' + Date.now(),
                username: username,
                token: 'token_' + Date.now(),
                is_premium: false
            };

            // 保存到本地存储
            localStorage.setItem('fortune_token', userData.token);
            localStorage.setItem('fortune_user', JSON.stringify(userData));

            // 更新状态
            state.user = userData;
            updateUserUI();

            // 切换到登录标签
            switchAuthTab('login');

            // 清空表单
            document.getElementById('regUsername').value = '';
            document.getElementById('regPassword').value = '';
            document.getElementById('regConfirm').value = '';

            showToast('注册成功！', 'success');
            hideLoading();
        }, 1000);

    } catch (error) {
        showToast('注册失败，请重试', 'error');
        hideLoading();
    }
}

// 退出登录
function logout() {
    localStorage.removeItem('fortune_token');
    localStorage.removeItem('fortune_user');
    state.user = null;
    updateUserUI();
    showToast('已退出登录', 'success');
}

// 计算命理
async function calculateFortune() {
    const gender = document.querySelector('.gender-option.active').dataset.gender;
    const year = parseInt(document.getElementById('birthYear').value);
    const month = parseInt(document.getElementById('birthMonth').value);
    const day = parseInt(document.getElementById('birthDay').value);
    const hour = document.getElementById('birthHour').value;

    if (!year || !month || !day) {
        showToast('请填写完整的出生信息', 'error');
        return;
    }

    showLoading();

    try {
        // 模拟API调用
        setTimeout(() => {
            // 计算示例
            const weight = (year % 10 + month + day) / 10;
            const roundedWeight = Math.round(weight * 10) / 10;

            // 基础解读
            let fortune = '';
            if (weight < 2.2) {
                fortune = "骨重较轻，早年较为艰辛，但中年后运势逐渐好转。";
            } else if (weight < 3.2) {
                fortune = "骨重适中，一生平稳，衣食无忧。";
            } else if (weight < 4.2) {
                fortune = "骨重较好，福禄双全，运势亨通。";
            } else if (weight < 5.2) {
                fortune = "骨重上佳，富贵可期，名利双收。";
            } else {
                fortune = "骨重极佳，大富大贵，天生好命。";
            }

            // 保存结果
            state.currentResult = {
                session_id: 'session_' + Date.now(),
                weight: roundedWeight,
                weight_str: `${Math.floor(roundedWeight)}两${Math.round((roundedWeight - Math.floor(roundedWeight)) * 10)}钱`,
                fortune: fortune,
                gender: gender,
                year: year,
                month: month,
                day: day,
                hour: hour
            };

            // 显示结果
            displayBasicResult();

            // 显示结果区域
            document.getElementById('resultSection').style.display = 'block';
            document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });

            // 隐藏解锁区域，显示解锁选项
            document.getElementById('unlockSection').style.display = 'block';
            document.getElementById('unlockedSection').style.display = 'none';

            showToast('测算完成！', 'success');
            hideLoading();
        }, 1500);

    } catch (error) {
        showToast('计算失败，请重试', 'error');
        hideLoading();
    }
}

// 显示基础结果
function displayBasicResult() {
    if (!state.currentResult) return;

    const result = state.currentResult;

    document.getElementById('weightValue').textContent = result.weight;
    document.getElementById('weightChinese').textContent = result.weight_str;
    document.getElementById('resultGender').textContent = result.gender;
    document.getElementById('resultBirthday').textContent = `${result.year}年${result.month}月${result.day}日`;
    document.getElementById('resultHour').textContent = result.hour;
    document.getElementById('basicFortune').textContent = result.fortune;
}

// 观看广告
function watchAd() {
    if (!state.user) {
        showToast('请先登录以观看广告', 'error');
        openModal('authModal');
        return;
    }

    openModal('adModal');
    resetAdTimer();
}

// 开始广告
function startAd() {
    const btn = document.querySelector('#adModal .btn-primary');
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 广告播放中...';

    state.remainingAdTime = CONFIG.AD_DURATION;
    document.getElementById('timerCount').textContent = state.remainingAdTime;
    document.getElementById('timerBar').style.width = '0%';

    state.adTimer = setInterval(() => {
        state.remainingAdTime--;
        document.getElementById('timerCount').textContent = state.remainingAdTime;
        document.getElementById('timerBar').style.width =
            `${((CONFIG.AD_DURATION - state.remainingAdTime) / CONFIG.AD_DURATION) * 100}%`;

        if (state.remainingAdTime <= 0) {
            clearInterval(state.adTimer);
            completeAd();
        }
    }, 1000);
}

// 完成广告
function completeAd() {
    showToast('广告观看完成！详细解读已解锁24小时。', 'success');
    closeModal('adModal');

    // 显示已解锁状态
    document.getElementById('unlockSection').style.display = 'none';
    document.getElementById('unlockedSection').style.display = 'block';

    // 设置解锁信息
    const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000);
    document.getElementById('unlockInfo').textContent =
        `通过广告解锁，有效期至: ${expiry.toLocaleString()}`;

    resetAdTimer();
}

// 重置广告计时器
function resetAdTimer() {
    clearInterval(state.adTimer);
    state.remainingAdTime = CONFIG.AD_DURATION;
    document.getElementById('timerCount').textContent = state.remainingAdTime;
    document.getElementById('timerBar').style.width = '0%';

    const btn = document.querySelector('#adModal .btn-primary');
    if (btn) {
        btn.disabled = false;
        btn.innerHTML = '开始观看广告';
    }
}

// 打开支付
function openPayment() {
    if (!state.user) {
        showToast('请先登录以进行支付', 'error');
        openModal('authModal');
        return;
    }

    openModal('paymentModal');
    document.getElementById('paymentQrContainer').style.display = 'none';
    document.getElementById('checkPaymentBtn').style.display = 'none';
}

// 创建支付
function createPayment() {
    if (!state.currentResult) {
        showToast('请先进行计算', 'error');
        return;
    }

    const selectedMethod = document.querySelector('.payment-method.active').dataset.method;
    const btn = document.querySelector('#paymentModal .btn-primary');

    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 创建订单中...';

    // 模拟API调用
    setTimeout(() => {
        state.paymentOrderId = 'ORD' + Date.now();

        // 显示支付信息
        document.getElementById('orderId').textContent = state.paymentOrderId;
        document.getElementById('paymentAmount').textContent = CONFIG.BASIC_PRICE;
        document.getElementById('paymentMethodName').textContent =
            selectedMethod === 'alipay' ? '支付宝' :
                selectedMethod === 'wechat' ? '微信' : '银行卡';

        // 显示二维码容器
        document.getElementById('paymentQrContainer').style.display = 'block';
        document.getElementById('checkPaymentBtn').style.display = 'inline-flex';

        // 生成模拟二维码
        document.getElementById('qrCode').innerHTML = `
            <div style="padding: 20px; text-align: center;">
                <i class="fas fa-qrcode" style="font-size: 100px; color: #666;"></i>
                <p style="margin-top: 10px; color: #666; font-size: 14px;">
                    模拟支付二维码<br>
                    订单号: ${state.paymentOrderId}<br>
                    金额: ${CONFIG.BASIC_PRICE}元
                </p>
            </div>
        `;

        showToast('订单创建成功！请扫码支付。', 'success');
        btn.disabled = false;
        btn.innerHTML = '重新生成二维码';
    }, 1000);
}

// 检查支付状态
function checkPayment() {
    if (!state.paymentOrderId) return;

    const btn = document.getElementById('checkPaymentBtn');
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 检查中...';

    // 模拟支付验证
    setTimeout(() => {
        const isPaid = Math.random() > 0.5; // 50%概率支付成功

        if (isPaid) {
            showToast('支付成功！详细解读已永久解锁。', 'success');
            closeModal('paymentModal');

            // 显示已解锁状态
            document.getElementById('unlockSection').style.display = 'none';
            document.getElementById('unlockedSection').style.display = 'block';
            document.getElementById('unlockInfo').textContent = '通过支付解锁，永久有效';
        } else {
            showToast('支付尚未完成，请稍后重试。', 'warning');
        }

        btn.disabled = false;
        btn.innerHTML = originalText;
    }, 1000);
}

// 查看详细解读
function viewDetailed() {
    if (!state.currentResult) return;

    const result = state.currentResult;
    const detailedContent = `
        【详细命理解读】
        骨重: ${result.weight_str}
        性别: ${result.gender}
        出生: ${result.year}年${result.month}月${result.day}日 ${result.hour}
        
        【早年运势 (1-30岁)】
        早年运势平稳，学业顺利，基础扎实，为未来发展奠定良好基础。
        
        【中年运势 (31-50岁)】
        中年是事业的黄金期，财运渐旺，把握机遇可成就一番事业。
        此阶段适合创业或事业发展，但需注意风险控制。
        
        【晚年运势 (51岁以后)】
        晚年安康幸福，子女孝顺，可享天伦之乐。
        此时财运稳定，适合养老规划。
        
        【事业建议】
        1. 选择稳定行业发展，避免频繁跳槽
        2. 注重人际关系维护，广结善缘
        3. 持续学习提升，保持竞争力
        4. 把握35-45岁黄金期，积极进取
        
        【财运分析】
        1. 正财运稳定，适合工资收入
        2. 偏财运中等，投资需谨慎
        3. 45岁后财运渐佳，适合理财规划
        4. 避免高风险投资，稳健为主
        
        【感情婚姻】
        1. 注重家庭和谐，相互理解支持
        2. 选择合适伴侣，共同成长
        3. 培养共同兴趣，增进感情
        4. 中年后感情更加稳定和谐
        
        【健康提醒】
        1. 注意饮食规律，避免暴饮暴食
        2. 适量运动，保持良好体态
        3. 定期体检，预防疾病
        4. 保持良好心态，乐观向上
        
        【开运建议】
        1. 可佩戴玉石饰品增强运势
        2. 办公桌东方放置绿植
        3. 家居布置以暖色调为主
        4. 多行善事，积累福报
        
        温馨提示：命运掌握在自己手中，此解读仅供参考。
        愿您把握机遇，创造美好人生！
    `;

    document.getElementById('detailedContent').textContent = detailedContent;
    document.getElementById('resultSection').style.display = 'none';
    document.getElementById('detailedSection').style.display = 'block';
    document.getElementById('detailedSection').scrollIntoView({ behavior: 'smooth' });
}

// 返回基础结果
function backToBasic() {
    document.getElementById('detailedSection').style.display = 'none';
    document.getElementById('resultSection').style.display = 'block';
    document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
}

// 保存报告
function saveReport() {
    if (!state.currentResult) {
        showToast('没有可保存的结果', 'error');
        return;
    }

    const result = state.currentResult;
    const report = `
袁天罡称骨算命报告
====================

生成时间: ${new Date().toLocaleString('zh-CN')}
骨重: ${result.weight}两 (${result.weight_str})
性别: ${result.gender}
出生: ${result.year}年${result.month}月${result.day}日
时辰: ${result.hour}

【基础解读】
${result.fortune}

====================
仅供娱乐参考
© 2024 袁天罡称骨算命系统
    `;

    const blob = new Blob([report], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `称骨算命报告_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    showToast('报告已保存', 'success');
}

// 分享结果
function shareResult() {
    if (!state.currentResult) {
        showToast('没有可分享的结果', 'error');
        return;
    }

    const result = state.currentResult;
    const shareText = `🎯 我的称骨算命结果：
骨重: ${result.weight_str}
命理: ${result.fortune.substring(0, 50)}...
快来测算你的命运吧！`;

    if (navigator.share) {
        navigator.share({
            title: '称骨算命结果',
            text: shareText,
            url: window.location.href
        }).then(() => {
            showToast('分享成功！', 'success');
        }).catch(() => {
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

// 复制到剪贴板
function copyToClipboard(text) {
    navigator.clipboard.writeText(text)
        .then(() => {
            showToast('结果已复制到剪贴板', 'success');
        })
        .catch(() => {
            const textArea = document.createElement('textarea');
            textArea.value = text;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            showToast('结果已复制到剪贴板', 'success');
        });
}

// 升级VIP
function upgradeVIP() {
    showToast('VIP功能即将开放，敬请期待！', 'info');
}

// 关于我们
function showAbout() {
    alert('袁天罡称骨算命系统\n\n基于千年命理智慧，结合现代算法，为您提供专业的运势分析和人生指导。\n\n我们致力于传承中华传统文化，让命理智慧服务现代生活。');
}

// 隐私政策
function showPrivacy() {
    alert('隐私政策\n\n1. 我们重视您的隐私，所有个人信息都将严格保密。\n2. 我们不会向第三方出售或分享您的个人信息。\n3. 所有测算结果仅供娱乐参考。\n4. 您有权随时删除您的账户和数据。');
}

// 联系我们
function showContact() {
    alert('联系我们\n\n如有任何问题或建议，请通过以下方式联系我们：\n\n邮箱: support@fortune.com\n客服热线: 400-888-8888\n服务时间: 9:00-18:00（工作日）');
}

// 全局函数导出
window.calculateFortune = calculateFortune;
window.watchAd = watchAd;
window.openPayment = openPayment;
window.upgradeVIP = upgradeVIP;
window.startAd = startAd;
window.createPayment = createPayment;
window.checkPayment = checkPayment;
window.viewDetailed = viewDetailed;
window.backToBasic = backToBasic;
window.saveReport = saveReport;
window.shareResult = shareResult;
window.logout = logout;
window.login = login;
window.register = register;
window.showAbout = showAbout;
window.showPrivacy = showPrivacy;
window.showContact = showContact;
window.openModal = openModal;
window.closeModal = closeModal;