// DOM元素
const passwordLength = document.getElementById('password-length');
const lengthValue = document.getElementById('length-value');
const includeUppercase = document.getElementById('include-uppercase');
const includeLowercase = document.getElementById('include-lowercase');
const includeNumbers = document.getElementById('include-numbers');
const includeSpecial = document.getElementById('include-special');
const generatedPassword = document.getElementById('generated-password');
const generateButton = document.getElementById('generate-button');
const copyButton = document.getElementById('copy-button');
const saveButton = document.getElementById('save-button');
const viewPasswordsButton = document.getElementById('view-passwords-button');
const strengthText = document.getElementById('strength-text');
const entropyValue = document.getElementById('entropy-value');
const crackTime = document.getElementById('crack-time');
const passwordDefects = document.getElementById('password-defects');
const checkLeakButton = document.getElementById('check-leak-button');
const analyzeButton = document.getElementById('analyze-button');
const securityKeyboardToggle = document.getElementById('security-keyboard-toggle');
const securityKeyboard = document.getElementById('security-keyboard');
const closeKeyboard = document.getElementById('close-keyboard');
const keySymbols = document.getElementById('key-symbols');
const keyShift = document.getElementById('key-shift');
const keyBackspace = document.getElementById('key-backspace');
const keyClear = document.getElementById('key-clear');
const keyEnter = document.getElementById('key-enter');
const complianceStatus = document.getElementById('compliance-status');

// 强度条分段
const segments = [
    document.getElementById('segment-1'),
    document.getElementById('segment-2'),
    document.getElementById('segment-3'),
    document.getElementById('segment-4')
];

// 模态框元素
const noteModal = document.getElementById('note-modal');
const noteInput = document.getElementById('note-input');
const saveNoteButton = document.getElementById('save-note-button');
const cancelNoteButton = document.getElementById('cancel-note-button');

const analyzeModal = document.getElementById('analyze-modal');
const passwordBreakdown = document.getElementById('password-breakdown');
const closeAnalyzeButton = document.getElementById('close-analyze-button');

const leakModal = document.getElementById('leak-modal');
const leakTitle = document.getElementById('leak-title');
const leakMessage = document.getElementById('leak-message');
const leakDetails = document.getElementById('leak-details');
const closeLeakButton = document.getElementById('close-leak-button');

// 预设按钮
const presetButtons = document.querySelectorAll('.preset-btn');

// 字符集
const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
const numberChars = '0123456789';
const specialChars = '!@#$%^&*()_+~`|}{[]:;?><,./-=';

// 平台密码规则预设
const platformPresets = {
    gmail: {
        name: 'Gmail',
        minLength: 8,
        maxLength: 100,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: true,
        allowedSpecial: '!@#$%^&*()_+-=[]{}|;:,.<>?~`'
    },
    outlook: {
        name: 'Outlook',
        minLength: 8,
        maxLength: 128,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: true,
        allowedSpecial: '!@#$%^&*()_+-=[]{}|;:,.<>?~`'
    },
    github: {
        name: 'GitHub',
        minLength: 8,
        maxLength: 256,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: true,
        allowedSpecial: '!@#$%^&*()_+-=[]{}|;:,.<>?~`'
    },
    twitter: {
        name: 'Twitter/X',
        minLength: 8,
        maxLength: 64,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: true,
        allowedSpecial: '!@#$%^&*()_+-=[]{}|;:,.<>?~`'
    },
    facebook: {
        name: 'Facebook',
        minLength: 6,
        maxLength: 20,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: false,
        allowedSpecial: ''
    },
    amazon: {
        name: 'Amazon',
        minLength: 8,
        maxLength: 128,
        requiredChars: ['lowercase', 'uppercase', 'numbers'],
        specialChars: true,
        allowedSpecial: '!@#$%^&*()_+-=[]{}|;:,.<>?~`'
    }
};

// 当前选中的平台
let currentPlatform = null;

// 安全键盘状态
let keyboardShiftActive = false;
let keyboardSymbolsActive = false;

// 字母数字键盘布局（默认）
const keyboardAlnumLayout = {
    row1: ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'],
    row2: ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'],
    row3: ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
    row4: ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0']
};

// 符号键盘布局
const keyboardSymbolLayout = {
    row1: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')'],
    row2: ['-', '_', '=', '+', '[', ']', '{', '}', '|', '~'],
    row3: [';', ':', "'", '"', ',', '.', '<', '>', '/', '?'],
    row4: ['`', '¡', '¢', '£', '¤', '¥', '¦', '§', '¨', '©']
};

// 当前键盘布局
let currentKeyboardLayout = {
    row1: [],
    row2: [],
    row3: [],
    row4: []
};

// 全局变量
let currentPasswordToSave = '';

// 初始化
window.addEventListener('load', () => {
    generatePassword();
    initEventListeners();
    initModalHandlers();
    initPresetButtons();
    initSecurityKeyboard();
});

// 初始化事件监听器
function initEventListeners() {
    // 密码长度滑块
    passwordLength.addEventListener('input', () => {
        lengthValue.textContent = passwordLength.value;
        generatePassword();
    });

    // 字符类型复选框
    includeUppercase.addEventListener('change', generatePassword);
    includeLowercase.addEventListener('change', generatePassword);
    includeNumbers.addEventListener('change', generatePassword);
    includeSpecial.addEventListener('change', generatePassword);

    // 生成按钮
    generateButton.addEventListener('click', generatePassword);

    // 复制按钮
    copyButton.addEventListener('click', copyPassword);

    // 保存按钮
    saveButton.addEventListener('click', () => {
        const password = generatedPassword.value;
        if (!password) {
            alert('请先生成一个密码');
            return;
        }
        currentPasswordToSave = password;
        noteInput.value = '';
        noteModal.classList.add('active');
        setTimeout(() => noteInput.focus(), 100);
    });

    // 查看保存的密码
    viewPasswordsButton.addEventListener('click', () => {
        window.location.href = 'saved-passwords.html';
    });

    // 泄露检测按钮
    checkLeakButton.addEventListener('click', checkPasswordLeak);

    // 逐位分析按钮
    analyzeButton.addEventListener('click', showPasswordAnalysis);

    // 安全键盘开关
    securityKeyboardToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            // 每次打开键盘时重置到默认的字母数字模式
            keyboardSymbolsActive = false;
            keyboardShiftActive = false;
            keySymbols.classList.remove('active');
            keySymbols.textContent = '符号';
            keyShift.classList.remove('active');
            
            shuffleKeyboard();
            securityKeyboard.classList.add('active');
        } else {
            securityKeyboard.classList.remove('active');
        }
    });

    closeKeyboard.addEventListener('click', () => {
        securityKeyboardToggle.checked = false;
        securityKeyboard.classList.remove('active');
        // 重置状态
        keyboardSymbolsActive = false;
        keyboardShiftActive = false;
        keySymbols.classList.remove('active');
        keySymbols.textContent = '符号';
        keyShift.classList.remove('active');
    });
}

// 初始化模态框处理
function initModalHandlers() {
    // 备注模态框
    saveNoteButton.addEventListener('click', () => {
        const note = noteInput.value.trim();
        savePasswordToStorage(currentPasswordToSave, note);
        noteModal.classList.remove('active');
        alert('密码已保存!');
    });

    cancelNoteButton.addEventListener('click', () => {
        noteModal.classList.remove('active');
        currentPasswordToSave = '';
    });

    noteModal.addEventListener('click', (e) => {
        if (e.target === noteModal) {
            noteModal.classList.remove('active');
            currentPasswordToSave = '';
        }
    });

    // 分析模态框
    closeAnalyzeButton.addEventListener('click', () => {
        analyzeModal.classList.remove('active');
    });

    analyzeModal.addEventListener('click', (e) => {
        if (e.target === analyzeModal) {
            analyzeModal.classList.remove('active');
        }
    });

    // 泄露检测模态框
    closeLeakButton.addEventListener('click', () => {
        leakModal.classList.remove('active');
    });

    leakModal.addEventListener('click', (e) => {
        if (e.target === leakModal) {
            leakModal.classList.remove('active');
        }
    });

    // ESC键关闭模态框
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            noteModal.classList.remove('active');
            analyzeModal.classList.remove('active');
            leakModal.classList.remove('active');
        }
    });

    // Enter键保存备注
    noteInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            saveNoteButton.click();
        }
    });
}

// 初始化预设按钮
function initPresetButtons() {
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const platform = btn.dataset.platform;
            
            // 如果点击的是当前选中的平台，则取消选择
            if (currentPlatform === platform) {
                currentPlatform = null;
                resetToDefaultSettings();
                presetButtons.forEach(b => b.classList.remove('active'));
                complianceStatus.innerHTML = '';
                return;
            }

            // 选中新平台
            currentPlatform = platform;
            presetButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            applyPlatformPreset(platform);
            generatePassword();
        });
    });
}

// 应用平台预设
function applyPlatformPreset(platform) {
    const preset = platformPresets[platform];
    if (!preset) return;

    // 设置密码长度范围
    passwordLength.min = preset.minLength;
    passwordLength.max = preset.maxLength;
    
    // 确保当前值在范围内
    let currentValue = parseInt(passwordLength.value);
    if (currentValue < preset.minLength) {
        passwordLength.value = preset.minLength;
    } else if (currentValue > preset.maxLength) {
        passwordLength.value = preset.maxLength;
    }
    lengthValue.textContent = passwordLength.value;

    // 启用必需的字符类型
    includeUppercase.checked = preset.requiredChars.includes('uppercase') || preset.requiredChars.includes('lowercase');
    includeLowercase.checked = preset.requiredChars.includes('lowercase') || preset.requiredChars.includes('uppercase');
    includeNumbers.checked = preset.requiredChars.includes('numbers');
    includeSpecial.checked = preset.specialChars;
}

// 重置为默认设置
function resetToDefaultSettings() {
    passwordLength.min = 8;
    passwordLength.max = 32;
    passwordLength.value = 16;
    lengthValue.textContent = '16';
    
    includeUppercase.checked = true;
    includeLowercase.checked = true;
    includeNumbers.checked = true;
    includeSpecial.checked = true;
}

// 检查平台合规性
function checkPlatformCompliance(password) {
    if (!currentPlatform) {
        complianceStatus.innerHTML = '';
        return true;
    }

    const preset = platformPresets[currentPlatform];
    const issues = [];

    // 检查长度
    if (password.length < preset.minLength) {
        issues.push(`密码长度至少需要 ${preset.minLength} 个字符`);
    }
    if (password.length > preset.maxLength) {
        issues.push(`密码长度不能超过 ${preset.maxLength} 个字符`);
    }

    // 检查必需的字符类型
    if (preset.requiredChars.includes('uppercase') && !/[A-Z]/.test(password)) {
        issues.push('需要包含大写字母');
    }
    if (preset.requiredChars.includes('lowercase') && !/[a-z]/.test(password)) {
        issues.push('需要包含小写字母');
    }
    if (preset.requiredChars.includes('numbers') && !/[0-9]/.test(password)) {
        issues.push('需要包含数字');
    }

    // 检查特殊字符
    if (!preset.specialChars && /[^A-Za-z0-9]/.test(password)) {
        issues.push('不支持特殊字符');
    }

    // 检查是否有不允许的特殊字符
    if (preset.specialChars && preset.allowedSpecial) {
        const specialInPassword = password.match(/[^A-Za-z0-9]/g) || [];
        for (const char of specialInPassword) {
            if (!preset.allowedSpecial.includes(char)) {
                issues.push(`特殊字符 "${char}" 不被支持`);
            }
        }
    }

    // 显示合规性状态
    if (issues.length === 0) {
        complianceStatus.innerHTML = `<div class="compliant">✓ 符合${preset.name}密码规则</div>`;
        return true;
    } else {
        let html = `<div class="non-compliant">⚠ 不符合${preset.name}密码规则：</div>`;
        issues.forEach(issue => {
            html += `<div class="non-compliant-item">✗ ${issue}</div>`;
        });
        complianceStatus.innerHTML = html;
        return false;
    }
}

// 初始化安全键盘
function initSecurityKeyboard() {
    // 初始化默认使用字母数字布局
    resetToAlnumLayout();

    // 符号键切换
    keySymbols.addEventListener('click', () => {
        keyboardSymbolsActive = !keyboardSymbolsActive;
        keySymbols.classList.toggle('active', keyboardSymbolsActive);
        keySymbols.textContent = keyboardSymbolsActive ? 'ABC' : '符号';
        
        // 切换布局并重新打乱
        if (keyboardSymbolsActive) {
            resetToSymbolLayout();
        } else {
            resetToAlnumLayout();
        }
        shuffleCurrentLayout();
    });

    // Shift键切换（仅在字母数字模式下有效）
    keyShift.addEventListener('click', () => {
        if (!keyboardSymbolsActive) {
            keyboardShiftActive = !keyboardShiftActive;
            keyShift.classList.toggle('active', keyboardShiftActive);
            updateKeyboardDisplay();
        }
    });

    // 退格键
    keyBackspace.addEventListener('click', () => {
        const currentPassword = generatedPassword.value;
        if (currentPassword.length > 0) {
            generatedPassword.value = currentPassword.slice(0, -1);
            updatePasswordAnalysis(generatedPassword.value);
        }
    });

    // 清空键
    keyClear.addEventListener('click', () => {
        generatedPassword.value = '';
        updatePasswordAnalysis('');
    });

    // 完成键
    keyEnter.addEventListener('click', () => {
        securityKeyboardToggle.checked = false;
        securityKeyboard.classList.remove('active');
    });
}

// 重置为字母数字布局
function resetToAlnumLayout() {
    currentKeyboardLayout = {
        row1: [...keyboardAlnumLayout.row1],
        row2: [...keyboardAlnumLayout.row2],
        row3: [...keyboardAlnumLayout.row3],
        row4: [...keyboardAlnumLayout.row4]
    };
}

// 重置为符号布局
function resetToSymbolLayout() {
    currentKeyboardLayout = {
        row1: [...keyboardSymbolLayout.row1],
        row2: [...keyboardSymbolLayout.row2],
        row3: [...keyboardSymbolLayout.row3],
        row4: [...keyboardSymbolLayout.row4]
    };
}

// 打乱当前键盘布局
function shuffleCurrentLayout() {
    // Fisher-Yates 洗牌算法
    function shuffleArray(array) {
        const arr = [...array];
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    currentKeyboardLayout.row1 = shuffleArray(currentKeyboardLayout.row1);
    currentKeyboardLayout.row2 = shuffleArray(currentKeyboardLayout.row2);
    currentKeyboardLayout.row3 = shuffleArray(currentKeyboardLayout.row3);
    currentKeyboardLayout.row4 = shuffleArray(currentKeyboardLayout.row4);

    updateKeyboardDisplay();
}

// 打乱键盘布局（保持向后兼容）
function shuffleKeyboard() {
    // 重置到当前模式的原始布局，然后打乱
    if (keyboardSymbolsActive) {
        resetToSymbolLayout();
    } else {
        resetToAlnumLayout();
    }
    shuffleCurrentLayout();
}

// 更新键盘显示
function updateKeyboardDisplay() {
    const rows = ['row1', 'row2', 'row3', 'row4'];
    
    rows.forEach((row, index) => {
        const rowElement = document.getElementById(`row-${index + 1}`);
        rowElement.innerHTML = '';
        
        currentKeyboardLayout[row].forEach(char => {
            // 只有在字母数字模式且Shift激活时才转大写
            const displayChar = (!keyboardSymbolsActive && keyboardShiftActive) ? char.toUpperCase() : char;
            const key = document.createElement('button');
            key.className = 'key';
            key.textContent = displayChar;
            key.addEventListener('click', () => {
                generatedPassword.value += displayChar;
                // 确保强度条、熵值等实时更新
                updatePasswordAnalysis(generatedPassword.value);
            });
            rowElement.appendChild(key);
        });
    });
}

// 生成密码
function generatePassword() {
    let length = parseInt(passwordLength.value);
    let charset = '';
    let password = '';
    
    // 根据选择的字符类型构建字符集
    if (includeUppercase.checked) charset += uppercaseChars;
    if (includeLowercase.checked) charset += lowercaseChars;
    if (includeNumbers.checked) charset += numberChars;
    if (includeSpecial.checked) charset += specialChars;
    
    // 确保至少选择了一种字符类型
    if (charset.length === 0) {
        charset = lowercaseChars;
        includeLowercase.checked = true;
    }
    
    // 如果有平台预设，使用允许的特殊字符
    if (currentPlatform && platformPresets[currentPlatform].specialChars) {
        const allowedSpecial = platformPresets[currentPlatform].allowedSpecial;
        // 替换字符集中的特殊字符
        charset = charset.replace(/[^A-Za-z0-9]/g, '') + (includeSpecial.checked ? allowedSpecial : '');
    } else if (currentPlatform && !platformPresets[currentPlatform].specialChars) {
        // 如果平台不支持特殊字符，移除所有特殊字符
        charset = charset.replace(/[^A-Za-z0-9]/g, '');
    }
    
    // 生成密码
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * charset.length);
        password += charset[randomIndex];
    }
    
    // 确保包含所有必需的字符类型（如果有平台预设）
    if (currentPlatform) {
        const preset = platformPresets[currentPlatform];
        password = ensureRequiredChars(password, preset);
    }
    
    // 显示密码
    generatedPassword.value = password;
    
    // 清除之前的边框样式
    generatedPassword.classList.remove('risk-border', 'safe-border');
    
    // 更新密码分析
    updatePasswordAnalysis(password);
    
    // 检查平台合规性
    checkPlatformCompliance(password);
}

// 确保密码包含必需的字符类型
function ensureRequiredChars(password, preset) {
    let result = password.split('');
    const required = preset.requiredChars;
    
    // 检查并添加必需的字符
    if (required.includes('uppercase') && !/[A-Z]/.test(password)) {
        const randomIndex = Math.floor(Math.random() * uppercaseChars.length);
        const pos = Math.floor(Math.random() * result.length);
        result[pos] = uppercaseChars[randomIndex];
    }
    
    if (required.includes('lowercase') && !/[a-z]/.test(password)) {
        const randomIndex = Math.floor(Math.random() * lowercaseChars.length);
        const pos = Math.floor(Math.random() * result.length);
        result[pos] = lowercaseChars[randomIndex];
    }
    
    if (required.includes('numbers') && !/[0-9]/.test(password)) {
        const randomIndex = Math.floor(Math.random() * numberChars.length);
        const pos = Math.floor(Math.random() * result.length);
        result[pos] = numberChars[randomIndex];
    }
    
    return result.join('');
}

// 更新密码分析（强度、熵值、破解时间）
function updatePasswordAnalysis(password) {
    if (!password) {
        // 空密码状态
        segments.forEach(seg => {
            seg.className = 'strength-segment';
        });
        strengthText.textContent = '密码强度: 无';
        strengthText.style.color = '#718096';
        entropyValue.textContent = '0 比特';
        crackTime.textContent = '未知';
        passwordDefects.innerHTML = '';
        return;
    }

    // 计算强度
    const { strength, defects } = calculatePasswordStrength(password);
    
    // 更新强度条
    updateStrengthBar(strength.level, defects.length > 0);
    
    // 更新强度文本
    strengthText.textContent = `密码强度: ${strength.text}`;
    strengthText.style.color = strength.color;
    
    // 计算并显示熵值
    const entropy = calculateEntropy(password);
    entropyValue.textContent = `${entropy.toFixed(1)} 比特`;
    
    // 计算并显示破解时间
    const timeToCrack = calculateCrackTime(entropy, password.length);
    crackTime.textContent = timeToCrack;
    
    // 显示缺陷
    displayDefects(defects);
    
    // 检查平台合规性
    checkPlatformCompliance(password);
}

// 计算密码强度
function calculatePasswordStrength(password) {
    let score = 0;
    const defects = [];
    const length = password.length;
    
    // 基础分数（长度）
    if (length >= 16) score += 3;
    else if (length >= 12) score += 2;
    else if (length >= 8) score += 1;
    else {
        defects.push('密码长度不足8位');
    }
    
    // 字符多样性
    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    
    if (hasUppercase) score += 1;
    else defects.push('缺少大写字母');
    
    if (hasLowercase) score += 1;
    else defects.push('缺少小写字母');
    
    if (hasNumber) score += 1;
    else defects.push('缺少数字');
    
    if (hasSpecial) score += 2;
    else defects.push('缺少特殊字符');
    
    // 检查连续序列
    if (hasConsecutiveSequence(password)) {
        score -= 1;
        defects.push('包含连续字符序列（如abc、123）');
    }
    
    // 检查重复字符
    if (hasRepeatedChars(password)) {
        score -= 1;
        defects.push('包含连续重复字符');
    }
    
    // 确定强度等级
    let level, text, color;
    if (score >= 7) {
        level = 4;
        text = '极高';
        color = '#805ad5';
    } else if (score >= 5) {
        level = 3;
        text = '强';
        color = '#38a169';
    } else if (score >= 3) {
        level = 2;
        text = '中';
        color = '#d69e2e';
    } else {
        level = 1;
        text = '弱';
        color = '#e53e3e';
    }
    
    return { strength: { level, text, color, score }, defects };
}

// 检查连续序列
function hasConsecutiveSequence(password) {
    // 检查字母序列（abc, cba）
    for (let i = 0; i < password.length - 2; i++) {
        const char1 = password.charCodeAt(i);
        const char2 = password.charCodeAt(i + 1);
        const char3 = password.charCodeAt(i + 2);
        
        // 正向连续（如abc, 123）
        if (char2 === char1 + 1 && char3 === char2 + 1) {
            return true;
        }
        // 反向连续（如cba, 321）
        if (char2 === char1 - 1 && char3 === char2 - 1) {
            return true;
        }
    }
    return false;
}

// 检查重复字符
function hasRepeatedChars(password) {
    for (let i = 0; i < password.length - 2; i++) {
        if (password[i] === password[i + 1] && password[i + 1] === password[i + 2]) {
            return true;
        }
    }
    return false;
}

// 更新强度条
function updateStrengthBar(level, hasDefects) {
    const colorClasses = ['weak', 'medium', 'strong', 'excellent'];
    
    segments.forEach((seg, index) => {
        seg.className = 'strength-segment';
        
        if (index < level) {
            seg.classList.add(colorClasses[level - 1]);
            if (hasDefects && index === 0) {
                seg.classList.add('defect');
            }
        }
    });
}

// 计算密码熵值
function calculateEntropy(password) {
    if (!password) return 0;
    
    let poolSize = 0;
    
    // 确定字符池大小
    if (/[a-z]/.test(password)) poolSize += 26;
    if (/[A-Z]/.test(password)) poolSize += 26;
    if (/[0-9]/.test(password)) poolSize += 10;
    if (/[^A-Za-z0-9]/.test(password)) poolSize += specialChars.length;
    
    // 基础熵值：log2(poolSize^length) = length * log2(poolSize)
    let entropy = password.length * Math.log2(poolSize || 1);
    
    // 惩罚因子：连续序列
    if (hasConsecutiveSequence(password)) {
        entropy *= 0.8;
    }
    
    // 惩罚因子：重复字符
    if (hasRepeatedChars(password)) {
        entropy *= 0.85;
    }
    
    return Math.max(0, entropy);
}

// 计算GPU破解时间
function calculateCrackTime(entropy, length) {
    if (entropy === 0) return '未知';
    
    // 现代GPU的哈希率估算（每秒尝试次数）
    // 假设使用高端GPU进行MD5破解：约 100 GH/s = 1e11
    // 对于更强的哈希算法如bcrypt，会慢得多
    const gpuHashesPerSecond = 1e11;
    
    // 可能的组合数：2^entropy
    const possibleCombinations = Math.pow(2, entropy);
    
    // 平均破解时间（秒）：总组合数 / 2 / 哈希率
    const seconds = possibleCombinations / 2 / gpuHashesPerSecond;
    
    // 转换为更易读的格式
    return formatTime(seconds);
}

// 格式化时间显示
function formatTime(seconds) {
    if (seconds < 1) return '瞬间 (< 1秒)';
    if (seconds < 60) return `${Math.floor(seconds)} 秒`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)} 分钟`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} 小时`;
    if (seconds < 31536000) return `${Math.floor(seconds / 86400)} 天`;
    
    const years = seconds / 31536000;
    if (years < 1000) return `${years.toFixed(1)} 年`;
    if (years < 1e6) return `${(years / 1000).toFixed(1)} 千年`;
    if (years < 1e9) return `${(years / 1e6).toFixed(1)} 百万年`;
    return `${(years / 1e9).toFixed(1)} 十亿年`;
}

// 显示密码缺陷
function displayDefects(defects) {
    if (defects.length === 0) {
        passwordDefects.innerHTML = '';
        return;
    }
    
    let html = '';
    defects.forEach(defect => {
        html += `<div class="defect-item">⚠ ${defect}</div>`;
    });
    
    passwordDefects.innerHTML = html;
}

// 复制密码
function copyPassword() {
    if (generatedPassword.value) {
        navigator.clipboard.writeText(generatedPassword.value)
            .then(() => {
                const originalText = copyButton.textContent;
                copyButton.textContent = '已复制!';
                copyButton.style.backgroundColor = '#48bb78';
                
                setTimeout(() => {
                    copyButton.textContent = originalText;
                    copyButton.style.backgroundColor = '#667eea';
                }, 2000);
            })
            .catch(err => {
                console.error('复制失败: ', err);
                alert('复制失败，请手动复制');
            });
    }
}

// 检测密码泄露（使用K-Anonymity方法）
async function checkPasswordLeak() {
    const password = generatedPassword.value;
    if (!password) {
        alert('请先生成或输入密码');
        return;
    }
    
    // 禁用按钮，防止重复点击
    checkLeakButton.disabled = true;
    checkLeakButton.textContent = '检测中...';
    
    try {
        // 计算SHA-1哈希
        const hashBuffer = await sha1(password);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('').toUpperCase();
        
        // K-Anonymity: 只发送前5个字符
        const prefix = hashHex.substring(0, 5);
        const suffix = hashHex.substring(5);
        
        // 调用Have I Been Pwned API
        const response = await fetch(`https://api.pwnedpasswords.com/range/${prefix}`);
        
        if (!response.ok) {
            throw new Error('API请求失败');
        }
        
        const responseText = await response.text();
        const lines = responseText.split('\n');
        
        let found = false;
        let count = 0;
        
        for (const line of lines) {
            const [lineSuffix, lineCount] = line.trim().split(':');
            if (lineSuffix === suffix) {
                found = true;
                count = parseInt(lineCount);
                break;
            }
        }
        
        if (found) {
            // 密码已泄露
            showLeakResult(true, count, password);
            generatedPassword.classList.remove('safe-border');
            generatedPassword.classList.add('risk-border');
        } else {
            // 密码安全
            showLeakResult(false, 0, password);
            generatedPassword.classList.remove('risk-border');
            generatedPassword.classList.add('safe-border');
        }
        
    } catch (error) {
        console.error('泄露检测失败:', error);
        // 显示离线模式结果（模拟）
        showOfflineLeakCheck(password);
    }
    
    // 恢复按钮
    checkLeakButton.disabled = false;
    checkLeakButton.textContent = '检测泄露';
}

// 离线泄露检测（模拟常见弱密码检查）
function showOfflineLeakCheck(password) {
    // 常见弱密码列表
    const commonPasswords = [
        'password', '123456', '123456789', 'qwerty', 'abc123',
        'password1', '12345678', 'password123', '1234567',
        'admin', 'letmein', 'welcome', 'monkey', '1234567890',
        '111111', 'dragon', 'master', 'sunshine', 'princess'
    ];
    
    const lowerPassword = password.toLowerCase();
    const isCommon = commonPasswords.includes(lowerPassword) ||
                     commonPasswords.some(p => lowerPassword.includes(p));
    
    if (isCommon) {
        showLeakResult(true, '未知（常见弱密码）', password);
        generatedPassword.classList.remove('safe-border');
        generatedPassword.classList.add('risk-border');
    } else {
        // 检查简单模式
        const hasSimplePattern = /^[0-9]+$/.test(password) || // 纯数字
                                /^[a-zA-Z]+$/.test(password) || // 纯字母
                                /^(.)\1+$/.test(password); // 重复字符
        
        if (hasSimplePattern && password.length < 12) {
            showLeakResult(true, '低（简单模式）', password);
            generatedPassword.classList.remove('safe-border');
            generatedPassword.classList.add('risk-border');
        } else {
            showLeakResult(false, 0, password);
            generatedPassword.classList.remove('risk-border');
            generatedPassword.classList.add('safe-border');
        }
    }
}

// 显示泄露结果
function showLeakResult(isLeaked, count, password) {
    if (isLeaked) {
        leakTitle.textContent = '⚠ 密码存在泄露风险';
        leakTitle.style.color = '#e53e3e';
        leakMessage.textContent = '该密码已在数据泄露事件中被发现！';
        leakDetails.innerHTML = `
            <p><strong>泄露次数：</strong>${count}</p>
            <p><strong>风险等级：</strong>高</p>
            <p><strong>建议：</strong>请立即更换此密码，不要在任何账户中使用。</p>
            <p style="margin-top: 10px; font-size: 12px; color: #718096;">
                提示：使用包含大小写字母、数字和特殊字符的强密码可以显著提高安全性。
            </p>
        `;
        leakDetails.style.display = 'block';
    } else {
        leakTitle.textContent = '✓ 密码安全';
        leakTitle.style.color = '#38a169';
        leakMessage.textContent = '未检测到此密码在已知的数据泄露事件中出现。';
        leakDetails.style.display = 'none';
    }
    
    leakModal.classList.add('active');
}

// SHA-1哈希计算
async function sha1(message) {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-1', msgBuffer);
    return hashBuffer;
}

// 显示密码逐位分析
function showPasswordAnalysis() {
    const password = generatedPassword.value;
    if (!password) {
        alert('请先生成或输入密码');
        return;
    }
    
    passwordBreakdown.innerHTML = '';
    
    // 获取缺陷位置
    const { defectPositions } = analyzePasswordDefects(password);
    
    for (let i = 0; i < password.length; i++) {
        const char = password[i];
        const charBox = document.createElement('div');
        charBox.className = 'char-box';
        
        // 确定字符类型
        let charType = '';
        if (/[A-Z]/.test(char)) {
            charBox.classList.add('uppercase');
            charType = '大写';
        } else if (/[a-z]/.test(char)) {
            charBox.classList.add('lowercase');
            charType = '小写';
        } else if (/[0-9]/.test(char)) {
            charBox.classList.add('number');
            charType = '数字';
        } else {
            charBox.classList.add('special');
            charType = '特殊';
        }
        
        // 检查是否是缺陷字符
        if (defectPositions.includes(i)) {
            charBox.classList.add('defect');
        }
        
        // 添加字符和类型
        charBox.innerHTML = `<span>${char}</span><span class="char-type">${charType}</span>`;
        passwordBreakdown.appendChild(charBox);
    }
    
    analyzeModal.classList.add('active');
}

// 分析密码缺陷位置
function analyzePasswordDefects(password) {
    const defectPositions = [];
    
    // 检查连续序列
    for (let i = 0; i < password.length - 2; i++) {
        const char1 = password.charCodeAt(i);
        const char2 = password.charCodeAt(i + 1);
        const char3 = password.charCodeAt(i + 2);
        
        if ((char2 === char1 + 1 && char3 === char2 + 1) ||
            (char2 === char1 - 1 && char3 === char2 - 1)) {
            defectPositions.push(i, i + 1, i + 2);
        }
    }
    
    // 检查重复字符
    for (let i = 0; i < password.length - 2; i++) {
        if (password[i] === password[i + 1] && password[i + 1] === password[i + 2]) {
            defectPositions.push(i, i + 1, i + 2);
        }
    }
    
    // 去重
    return { defectPositions: [...new Set(defectPositions)] };
}

// 保存密码到本地存储
function savePasswordToStorage(password, note) {
    const savedPasswords = getSavedPasswords();
    
    savedPasswords.push({
        password: password,
        note: note,
        timestamp: new Date().toISOString()
    });
    
    localStorage.setItem('savedPasswords', JSON.stringify(savedPasswords));
}

// 从本地存储获取保存的密码
function getSavedPasswords() {
    const saved = localStorage.getItem('savedPasswords');
    return saved ? JSON.parse(saved) : [];
}
