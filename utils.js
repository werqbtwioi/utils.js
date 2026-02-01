// utils.js - ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ
console.log('🛠️ Загрузка утилит...');

// Показ уведомления
function showNotification(message, type = 'info') {
    console.log(`📢 ${type}: ${message}`);
    
    // Создаем уведомление
    const notification = document.createElement('div');
    notification.className = 'notification';
    
    let icon = '💡';
    let className = 'info';
    
    switch(type) {
        case 'success': 
            icon = '✅'; 
            className = 'success';
            break;
        case 'error': 
            icon = '❌'; 
            className = 'error';
            break;
        case 'warning': 
            icon = '⚠️'; 
            className = 'warning';
            break;
        case 'info': 
            icon = '💡'; 
            className = 'info';
            break;
    }
    
    notification.className = `notification ${className}`;
    notification.innerHTML = `
        <div class="notification-icon">${icon}</div>
        <div class="notification-content">${message}</div>
    `;
    
    document.body.appendChild(notification);
    
    // Автоматическое удаление через 3 секунды
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Генерация аватара
function generateAvatar(name) {
    if (!name) return '';
    
    const colors = [
        '#667eea', '#764ba2', '#f56565', '#ed8936', 
        '#ecc94b', '#48bb78', '#38b2ac', '#4299e1'
    ];
    
    const initials = name.charAt(0).toUpperCase();
    const colorIndex = initials.charCodeAt(0) % colors.length;
    const color = colors[colorIndex];
    
    // Создаем SVG аватар
    return `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100">
        <rect width="100" height="100" fill="${color}" rx="50"/>
        <text x="50" y="65" font-size="50" font-family="Arial" text-anchor="middle" fill="white">${initials}</text>
    </svg>`;
}

// Форматирование телефона
function formatPhoneInput(input) {
    let value = input.value.replace(/\D/g, '');
    
    if (value.length > 0) {
        if (value.length <= 3) {
            value = value;
        } else if (value.length <= 6) {
            value = value.slice(0, 3) + ' ' + value.slice(3);
        } else if (value.length <= 8) {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + '-' + value.slice(6);
        } else {
            value = value.slice(0, 3) + ' ' + value.slice(3, 6) + '-' + value.slice(6, 8) + '-' + value.slice(8, 10);
        }
        input.value = value;
    }
}

// Сохранение/загрузка из localStorage
function saveToStorage(key, data) {
    try {
        localStorage.setItem('mxm_' + key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Ошибка сохранения:', e);
        showNotification('Ошибка сохранения данных', 'error');
        return false;
    }
}

function loadFromStorage(key) {
    try {
        const data = localStorage.getItem('mxm_' + key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Ошибка загрузки:', e);
        return null;
    }
}

// Форматирование даты
function formatDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'только что';
    if (diff < 3600000) return `${Math.floor(diff / 60000)} мин назад`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)} ч назад`;
    if (diff < 604800000) return `${Math.floor(diff / 86400000)} дн назад`;
    
    return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });
}

// Генерация ID
function generateId(prefix = '') {
    return prefix + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Проверка файла на размер и тип
function validateFile(file, maxSizeMB = 10, allowedTypes = ['image/jpeg', 'image/png', 'image/gif']) {
    if (file.size > maxSizeMB * 1024 * 1024) {
        return `Файл слишком большой (максимум ${maxSizeMB}MB)`;
    }
    
    if (!allowedTypes.includes(file.type)) {
        return 'Неподдерживаемый формат файла';
    }
    
    return null;
}

// ================= ФУНКЦИИ ДЛЯ РАБОТЫ С ДРУЗЬЯМИ И СОЦИАЛЬНЫМИ ВЗАИМОДЕЙСТВИЯМИ =================

// Форматирование счетчиков (1 друг, 2 друга, 5 друзей)
function formatFriendsCount(count) {
    if (count === 0) return 'нет друзей';
    
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
        return `${count} друзей`;
    }
    
    switch(lastDigit) {
        case 1: return `${count} друг`;
        case 2:
        case 3:
        case 4: return `${count} друга`;
        default: return `${count} друзей`;
    }
}

// Форматирование счетчика лайков
function formatLikesCount(count) {
    if (count === 0) return '0';
    
    if (count >= 1000) {
        return (count / 1000).toFixed(1).replace('.0', '') + 'K';
    }
    
    return count.toString();
}

// Форматирование счетчика комментариев
function formatCommentsCount(count) {
    if (count === 0) return 'нет комментариев';
    
    const lastDigit = count % 10;
    const lastTwoDigits = count % 100;
    
    if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
        return `${count} комментариев`;
    }
    
    switch(lastDigit) {
        case 1: return `${count} комментарий`;
        case 2:
        case 3:
        case 4: return `${count} комментария`;
        default: return `${count} комментариев`;
    }
}

// Валидация ID друга
function validateFriendID(friendID) {
    if (!friendID) return 'Введите ID друга';
    if (!friendID.startsWith('@')) return 'ID должен начинаться с @';
    if (friendID.length < 3) return 'ID слишком короткий';
    if (friendID.length > 20) return 'ID слишком длинный';
    if (!/^@[a-zA-Z0-9_.]+$/.test(friendID)) return 'ID может содержать только буквы, цифры, _ и .';
    
    return null;
}

// Проверка возможности добавления в друзья
function canAddFriend(currentUser, targetUser) {
    if (!currentUser || !targetUser) return 'Ошибка данных';
    if (currentUser.id === targetUser.id) return 'Нельзя добавить себя в друзья';
    
    if (currentUser.friends && currentUser.friends.includes(targetUser.id)) {
        return 'Этот пользователь уже у вас в друзьях';
    }
    
    return null;
}

// Получение статуса онлайн
function getOnlineStatus(user) {
    if (!user) return '⚫ офлайн';
    
    if (user.online) {
        return '🟢 онлайн';
    } else if (user.lastSeen) {
        const lastSeen = new Date(user.lastSeen);
        const diff = Date.now() - lastSeen;
        
        if (diff < 60000) return '🟢 онлайн';
        if (diff < 300000) return '🟡 был(а) только что';
        if (diff < 3600000) return `⚫ был(а) ${Math.floor(diff / 60000)} мин назад`;
        if (diff < 86400000) return `⚫ был(а) ${Math.floor(diff / 3600000)} ч назад`;
        
        return `⚫ был(а) ${Math.floor(diff / 86400000)} дн назад`;
    }
    
    return '⚫ офлайн';
}

// Форматирование времени голосового статуса
function formatVoiceStatusTime(expiresAt) {
    if (!expiresAt) return 'истек';
    
    const expires = new Date(expiresAt);
    const now = new Date();
    const diff = expires - now;
    
    if (diff <= 0) return 'истек';
    
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    
    if (hours > 0) {
        return `${hours} ч ${minutes} мин`;
    } else if (minutes > 0) {
        return `${minutes} мин`;
    } else {
        return 'менее минуты';
    }
}

// Генерация уведомления о друзьях
function generateFriendNotification(fromUser, action) {
    switch(action) {
        case 'request':
            return `${fromUser} хочет добавить вас в друзья`;
        case 'accepted':
            return `${fromUser} принял(а) вашу заявку в друзья`;
        case 'added':
            return `Вы и ${fromUser} теперь друзья`;
        case 'removed':
            return `${fromUser} удалил(а) вас из друзей`;
        default:
            return `Действие от ${fromUser}`;
    }
}

// Обрезка длинного текста
function truncateText(text, maxLength = 50) {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    
    return text.substring(0, maxLength) + '...';
}

// Создание ссылки на профиль
function createProfileLink(userId) {
    return `javascript:openUserProfile('${userId}')`;
}

// Создание ссылки на чат
function createChatLink(userId) {
    return `javascript:startChatWithUser('${userId}')`;
}

// Проверка голосового статуса
function checkVoiceStatus(user) {
    if (!user || !user.voiceStatus) return null;
    
    const expiresAt = new Date(user.voiceStatus.expiresAt);
    const now = new Date();
    
    if (now > expiresAt) {
        return null; // Статус истек
    }
    
    return {
        hasStatus: true,
        isListened: user.voiceStatus.listened || false,
        expiresAt: expiresAt,
        duration: user.voiceStatus.duration || 3
    };
}

// Получение цвета для аватара по имени
function getAvatarColor(name) {
    if (!name) return '#667eea';
    
    const colors = [
        '#667eea', '#764ba2', '#f56565', '#ed8936', 
        '#ecc94b', '#48bb78', '#38b2ac', '#4299e1',
        '#9f7aea', '#ed64a6', '#4c51bf', '#f56565'
    ];
    
    const index = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
    return colors[index];
}

// Экспортируем функции
window.showNotification = showNotification;
window.generateAvatar = generateAvatar;
window.formatPhoneInput = formatPhoneInput;
window.saveToStorage = saveToStorage;
window.loadFromStorage = loadFromStorage;
window.formatDate = formatDate;
window.generateId = generateId;
window.validateFile = validateFile;
window.formatFriendsCount = formatFriendsCount;
window.formatLikesCount = formatLikesCount;
window.formatCommentsCount = formatCommentsCount;
window.validateFriendID = validateFriendID;
window.canAddFriend = canAddFriend;
window.getOnlineStatus = getOnlineStatus;
window.formatVoiceStatusTime = formatVoiceStatusTime;
window.generateFriendNotification = generateFriendNotification;
window.truncateText = truncateText;
window.createProfileLink = createProfileLink;
window.createChatLink = createChatLink;
window.checkVoiceStatus = checkVoiceStatus;
window.getAvatarColor = getAvatarColor;

console.log('✅ Утилиты загружены');