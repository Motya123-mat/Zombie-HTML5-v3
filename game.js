(function() {
    'use strict';

    if (typeof Game === 'undefined') {
        alert('Ошибка загрузки модуля безопасности. Перезагрузите страницу.');
        return;
    }

    // ========== КОНСТАНТЫ ==========
    const WEAPONS = Object.freeze([
        { name: 'Нож кухонный', priceZombie: 0, priceRainbow: 0, damage: 10, maxDurability: -1, limited: false, cooldown: 1000 },
        { name: 'Мачете', priceZombie: 300, priceRainbow: 0, damage: 50, maxDurability: 100, limited: false, cooldown: 3000 },
        { name: 'Топор', priceZombie: 1000, priceRainbow: 0, damage: 100, maxDurability: 150, limited: false, cooldown: 2000 },
        { name: 'Пистолет глок', priceZombie: 5000, priceRainbow: 0, damage: 500, maxDurability: 200, limited: false, cooldown: 2000 },
        { name: 'Пистолет дигл', priceZombie: 8000, priceRainbow: 0, damage: 600, maxDurability: 250, limited: false, cooldown: 3000 },
        { name: 'Автомат Калашникова', priceZombie: 16000, priceRainbow: 0, damage: 900, maxDurability: 300, limited: false, cooldown: 2000 },
        { name: 'Сюрикены', priceZombie: 30000, priceRainbow: 0, damage: 1300, maxDurability: 350, limited: false, cooldown: 1000 },
        { name: 'Дробовик', priceZombie: 50000, priceRainbow: 0, damage: 3000, maxDurability: 200, limited: false, cooldown: 2000 },
        { name: 'Пулемёт', priceZombie: 80000, priceRainbow: 0, damage: 5000, maxDurability: 400, limited: false, cooldown: 2000 },
        { name: 'РПГ', priceZombie: 1200000, priceRainbow: 0, damage: 20000, maxDurability: 500, limited: false, cooldown: 3000 },
        { name: 'Миниган', priceZombie: 1650000, priceRainbow: 0, damage: 25000, maxDurability: 12000, limited: false, cooldown: 2000 },
        { name: 'Невидимые сюрикены', priceZombie: 1850000, priceRainbow: 0, damage: 28000, maxDurability: 15500, limited: false, cooldown: 2000 },
        { name: 'дубина', priceZombie: 1200, priceRainbow: 0, damage: 450, maxDurability: 180, limited: false, cooldown: 2000 },
        { name: 'копьё', priceZombie: 2500, priceRainbow: 0, damage: 650, maxDurability: 200, limited: false, cooldown: 3000 },
        { name: 'бумеранг', priceZombie: 1000, priceRainbow: 0, damage: 350, maxDurability: 100, limited: false, cooldown: 5000 },
        { name: 'лук', priceZombie: 500, priceRainbow: 0, damage: 150, maxDurability: 95, limited: false, cooldown: 1000 },
        { name: 'Меч', priceZombie: 850, priceRainbow: 0, damage: 200, maxDurability: 125, limited: false, cooldown: 2000 },
        { name: 'кинжал', priceZombie: 2000, priceRainbow: 0, damage: 1200, maxDurability: 300, limited: false, cooldown: 3000 },
        { name: 'булава', priceZombie: 950, priceRainbow: 0, damage: 450, maxDurability: 150, limited: false, cooldown: 2000 },
        { name: 'серп', priceZombie: 1850, priceRainbow: 0, damage: 750, maxDurability: 165, limited: false, cooldown: 3000 },
        { name: 'Радужный дробовик', priceZombie: 0, priceRainbow: 100, damage: 35000, maxDurability: 25000, limited: true, cooldown: 2000 },
        { name: 'Драконий меч', priceZombie: 0, priceRainbow: 150, damage: 25000, maxDurability: 30000, limited: true, cooldown: 3000 },
        { name: 'Меч молнии', priceZombie: 0, priceRainbow: 185, damage: 100000, maxDurability: 65000, limited: true, cooldown: 3000 },
        { name: 'Смертельный цветок', priceZombie: 0, priceRainbow: 0, damage: 2500, maxDurability: 8888, limited: false, cooldown: 2000 },
        { name: 'Конфетный меч', priceZombie: 0, priceRainbow: 0, damage: 161616, maxDurability: -1, limited: false, cooldown: 2000 }
    ]);

    const ZOMBIES = Object.freeze([
        { name: 'Зомби-страх', hp: 100, damage: 30, reward: 10 },
        { name: 'Зомби-силач', hp: 500, damage: 100, reward: 30 },
        { name: 'Зомби-хакер', hp: 1000, damage: 300, reward: 65 },
        { name: 'Зомби-невидимка', hp: 5000, damage: 1000, reward: 100 },
        { name: 'Зомби-прыгун', hp: 8000, damage: 1200, reward: 500 },
        { name: 'Зомби-скелет', hp: 10000, damage: 1800, reward: 850 },
        { name: 'Big Zombie', hp: 100000, damage: 5000, reward: 1000 }
    ]);

    const UNITS = Object.freeze([
        { name: 'Инженер', priceZombie: 100000, priceRainbow: 0, description: 'Чинит оружие раз в минуту' },
        { name: 'Саня механик', priceZombie: 0, priceRainbow: 100, description: 'Чинит оружие раз в 30 сек и наносит 1000 урона' }
    ]);

    const PROMO_CODES = Object.freeze({
        'KWLX927': { type: 'money', value: 5000 },
        'LSKBAOW': { type: 'money', value: 11111 },
        'MAGXWZ': { type: 'money', value: 30000 },
        'XGWWDK': { type: 'money', value: 88888 },
        'KQVDEW': { type: 'weapon', value: 'Пулемёт' },
        'KWHDBN': { type: 'weapon', value: 'Дробовик' },
        'KEBWL826': { type: 'weapon', value: 'Радужный дробовик' },
        'KEYCB836$#': { type: 'rainbow', value: 100 },
        'JDG82HSJ': { type: 'rainbow', value: 500 },
        'KWUXHEV': { type: 'special', password: 'KSN#&826' }
    });

    // ========== СОСТОЯНИЕ ==========
    let battleState = {
        mode: null,
        zombies: [],
        baseHp: 5000,
        currentZombieIndex: 0,
        selectedWeapon: null,
        waveNumber: 0,
        lastAttackTimes: {},
        unitTimers: []
    };

    // ========== ПЕРЕМЕННЫЕ ДЛЯ ОБМЕНА (WebRTC) ==========
    let peerConnection = null;
    let dataChannel = null;
    let signallingServer = null;
    let myId = Math.random().toString(36).substring(2, 8) + Date.now().toString(36);
    let peers = [];
    let pendingOffer = null;

    // DOM элементы
    const topBarName = document.getElementById('player-name');
    const topBarMoney = document.getElementById('money');
    const topBarRainbow = document.getElementById('rainbow-money');
    const tabs = document.querySelectorAll('.tab-btn');
    const screens = document.querySelectorAll('.screen');
    const battleContent = document.getElementById('battle-content');
    const backBtn = document.getElementById('back-to-main');
    const weaponShopContainer = document.getElementById('weapon-shop');
    const limitedShopContainer = document.getElementById('limited-shop');
    const inventoryContainer = document.getElementById('inventory-list');
    const unitsShopContainer = document.getElementById('units-shop');
    const promoInput = document.getElementById('promo-code');
    const promoApply = document.getElementById('apply-promo');
    const promoMessage = document.getElementById('promo-message');
    const passwordDialog = document.getElementById('password-dialog');
    const promoPassword = document.getElementById('promo-password');
    const submitPassword = document.getElementById('submit-password');
    const profileNameSpan = document.getElementById('current-name');
    const profileAvatarSpan = document.getElementById('current-avatar');
    const profileWavesSpan = document.getElementById('profile-waves');
    const avatarOptions = document.querySelectorAll('.avatar-option');
    const newNameInput = document.getElementById('new-name');
    const changeNameBtn = document.getElementById('change-name-btn');
    const findPlayersBtn = document.getElementById('find-players');
    const playerListDiv = document.getElementById('player-list');
    const tradeStatus = document.getElementById('trade-status');
    const tradeOfferDiv = document.getElementById('trade-offer');
    const tradeWeaponSelect = document.getElementById('trade-weapon');
    const tradeZombieInput = document.getElementById('trade-zombie');
    const tradeRainbowInput = document.getElementById('trade-rainbow');
    const sendOfferBtn = document.getElementById('send-offer');

    // ========== ВСПОМОГАТЕЛЬНЫЕ ==========
    function updateMoney() {
        if (topBarMoney) topBarMoney.textContent = Game.getMoney();
        if (topBarRainbow) topBarRainbow.textContent = Game.getRainbowMoney();
    }

    function updateTopBarName() {
        if (topBarName) topBarName.textContent = Game.getName();
    }

    function updateProfile() {
        if (profileNameSpan) profileNameSpan.textContent = Game.getName();
        if (profileAvatarSpan) profileAvatarSpan.textContent = Game.getAvatar();
        if (profileWavesSpan) profileWavesSpan.textContent = Game.getMaxWave();
        avatarOptions.forEach(opt => {
            if (opt.dataset.avatar === Game.getAvatar()) {
                opt.classList.add('selected');
            } else {
                opt.classList.remove('selected');
            }
        });
    }

    function switchTab(tabId) {
        tabs.forEach(btn => btn.classList.remove('active'));
        const tabBtn = document.querySelector(`[data-tab="${tabId}"]`);
        if (tabBtn) tabBtn.classList.add('active');
        screens.forEach(s => s.classList.remove('active'));
        const target = document.getElementById(`${tabId}-screen`);
        if (target) target.classList.add('active');

        if (tabId === 'shop') renderShop();
        if (tabId === 'limited') renderLimitedShop();
        if (tabId === 'inventory') renderInventory();
        if (tabId === 'units') renderUnitsShop();
        if (tabId === 'profile') updateProfile();
    }

    // ========== МАГАЗИНЫ ==========
    function renderShop() {
        if (!weaponShopContainer) return;
        weaponShopContainer.innerHTML = '';
        WEAPONS.filter(w => !w.limited && w.priceZombie > 0).forEach(w => {
            const card = document.createElement('div');
            card.className = 'item-card';
            const owned = Game.hasWeapon(w.name);
            card.innerHTML = `
                <strong>${w.name}</strong><br>
                💰 ${w.priceZombie}<br>
                ⚔️ ${w.damage}<br>
                🔧 ${w.maxDurability === -1 ? '∞' : w.maxDurability}<br>
                ⏱️ ${w.cooldown/1000} сек<br>
                <button ${owned ? 'disabled' : ''} data-weapon="${w.name}" data-price="${w.priceZombie}" data-currency="zombie">${owned ? 'Куплено' : 'Купить'}</button>
            `;
            weaponShopContainer.appendChild(card);
        });
    }

    function renderLimitedShop() {
        if (!limitedShopContainer) return;
        limitedShopContainer.innerHTML = '';
        WEAPONS.filter(w => w.limited).forEach(w => {
            const card = document.createElement('div');
            card.className = 'item-card';
            const owned = Game.hasWeapon(w.name);
            const blocked = Game.isDonateBlocked();
            card.innerHTML = `
                <strong>${w.name}</strong><br>
                🌈 ${w.priceRainbow}<br>
                ⚔️ ${w.damage}<br>
                🔧 ${w.maxDurability}<br>
                ⏱️ ${w.cooldown/1000} сек<br>
                <button ${owned || blocked ? 'disabled' : ''} data-weapon="${w.name}" data-price="${w.priceRainbow}" data-currency="rainbow">${owned ? 'Куплено' : (blocked ? 'Заблокировано' : 'Купить')}</button>
            `;
            limitedShopContainer.appendChild(card);
        });
    }

    function renderUnitsShop() {
        if (!unitsShopContainer) return;
        unitsShopContainer.innerHTML = '';
        UNITS.forEach(u => {
            const card = document.createElement('div');
            card.className = 'item-card';
            const owned = Game.hasUnit(u.name);
            const blocked = Game.isDonateBlocked();
            card.innerHTML = `
                <strong>${u.name}</strong><br>
                ${u.priceZombie > 0 ? '💰 ' + u.priceZombie : ''} ${u.priceRainbow > 0 ? '🌈 ' + u.priceRainbow : ''}<br>
                <small>${u.description}</small><br>
                ${!owned ? `<button data-unit="${u.name}" data-pricez="${u.priceZombie}" data-pricer="${u.priceRainbow}" ${blocked && u.priceRainbow > 0 ? 'disabled' : ''}>Купить</button>` : '<button disabled>Куплено</button>'}
            `;
            unitsShopContainer.appendChild(card);
        });
    }

    function handleBuy(e) {
        const btn = e.target.closest('button');
        if (!btn) return;
        const weapon = btn.dataset.weapon;
        const unit = btn.dataset.unit;
        const priceZ = parseInt(btn.dataset.pricez) || 0;
        const priceR = parseInt(btn.dataset.pricer) || 0;
        const currency = btn.dataset.currency;

        if (weapon) {
            const w = WEAPONS.find(w => w.name === weapon);
            if (!w) return;
            if (currency === 'zombie') {
                if (Game.deductMoney(w.priceZombie)) {
                    Game.addWeapon({ name: weapon, durability: w.maxDurability });
                    updateMoney();
                    renderShop();
                    renderInventory();
                } else alert('Недостаточно Zombie Coins');
            } else if (currency === 'rainbow') {
                if (Game.isDonateBlocked()) {
                    alert('Покупка донатных предметов заблокирована.');
                    return;
                }
                if (Game.deductRainbowMoney(w.priceRainbow)) {
                    Game.addWeapon({ name: weapon, durability: w.maxDurability });
                    updateMoney();
                    renderLimitedShop();
                    renderInventory();
                } else alert('Недостаточно Rainbow Coins');
            }
        } else if (unit) {
            if (Game.hasUnit(unit)) { alert('Уже есть'); return; }
            if (Game.isDonateBlocked() && priceR > 0) {
                alert('Покупка донатных предметов заблокирована.');
                return;
            }
            if (priceZ > 0 && Game.deductMoney(priceZ)) {
                Game.addUnit(unit);
                updateMoney();
                renderUnitsShop();
            } else if (priceR > 0 && Game.deductRainbowMoney(priceR)) {
                Game.addUnit(unit);
                updateMoney();
                renderUnitsShop();
            } else alert('Недостаточно средств');
        }
    }

    // ========== ИНВЕНТАРЬ ==========
    function renderInventory() {
        if (!inventoryContainer) return;
        inventoryContainer.innerHTML = '';
        const weapons = Game.getWeapons();
        if (weapons.length === 0) {
            inventoryContainer.innerHTML = '<p>Пусто</p>';
            return;
        }
        weapons.forEach(w => {
            const wd = WEAPONS.find(wd => wd.name === w.name);
            if (!wd) return;
            const max = wd.maxDurability;
            let durText = max === -1 ? '∞' : `${Math.floor((w.durability / max) * 100)}% (${w.durability}/${max})`;
            const card = document.createElement('div');
            card.className = 'item-card';
            card.innerHTML = `
                <strong>${w.name}</strong><br>
                🔧 ${durText}<br>
                ⏱️ ${wd.cooldown/1000} сек<br>
                ${max !== -1 && w.durability < max ? '<button class="repair-btn" data-weapon="' + w.name + '">🔧 Починить (1000)</button>' : ''}
            `;
            inventoryContainer.appendChild(card);
        });
        document.querySelectorAll('.repair-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                repairWeapon(btn.dataset.weapon);
            });
        });
    }

    function repairWeapon(weaponName) {
        const weapon = Game.getWeapon(weaponName);
        if (!weapon) return;
        const wd = WEAPONS.find(w => w.name === weaponName);
        if (!wd || wd.maxDurability === -1) return;
        if (weapon.durability >= wd.maxDurability) {
            alert('Уже полностью починено');
            return;
        }
        if (Game.getMoney() < 1000) {
            alert('Недостаточно Zombie Coins');
            return;
        }
        Game.deductMoney(1000);
        Game.updateWeaponDurability(weaponName, wd.maxDurability);
        updateMoney();
        renderInventory();
    }

    // ========== ПРОМОКОДЫ ==========
    let pendingSpecialCode = null;
    if (promoApply) {
        promoApply.addEventListener('click', () => {
            const code = promoInput.value.trim().toUpperCase();
            const promo = PROMO_CODES[code];
            if (!promo) {
                promoMessage.textContent = '❌ Неверный код';
                return;
            }
            if (Game.isPromoUsed(code)) {
                promoMessage.textContent = '⚠️ Уже активирован';
                return;
            }
            if (promo.type === 'special') {
                pendingSpecialCode = code;
                passwordDialog.style.display = 'block';
                promoMessage.textContent = 'Введите пароль:';
            } else {
                applyPromoDirect(code, promo);
            }
        });
    }

    if (submitPassword) {
        submitPassword.addEventListener('click', () => {
            const pass = promoPassword.value;
            const promo = PROMO_CODES[pendingSpecialCode];
            if (promo && promo.password === pass) {
                applyPromoDirect(pendingSpecialCode, promo);
                passwordDialog.style.display = 'none';
                promoPassword.value = '';
                pendingSpecialCode = null;
            } else {
                alert('Неверный пароль');
            }
        });
    }

    function applyPromoDirect(code, promo) {
        let success = false;
        if (promo.type === 'money') {
            Game.addMoney(promo.value);
            promoMessage.textContent = `✅ Получено ${promo.value} Zombie Coins`;
            success = true;
        } else if (promo.type === 'rainbow') {
            Game.addRainbowMoney(promo.value);
            promoMessage.textContent = `✅ Получено ${promo.value} Rainbow Coins`;
            success = true;
        } else if (promo.type === 'weapon') {
            const weaponName = promo.value;
            if (!Game.hasWeapon(weaponName)) {
                const wd = WEAPONS.find(w => w.name === weaponName);
                if (wd) {
                    Game.addWeapon({ name: weaponName, durability: wd.maxDurability });
                    promoMessage.textContent = `✅ Получено оружие: ${weaponName}`;
                    success = true;
                }
            } else {
                promoMessage.textContent = `⚠️ Оружие уже есть`;
                return;
            }
        } else if (promo.type === 'special') {
            WEAPONS.forEach(w => {
                if (w.name !== 'Нож кухонный' && !Game.hasWeapon(w.name)) {
                    Game.addWeapon({ name: w.name, durability: w.maxDurability });
                }
            });
            UNITS.forEach(u => {
                if (!Game.hasUnit(u.name)) Game.addUnit(u.name);
            });
            Game.setMoney(1e9);
            Game.setRainbowMoney(1e9);
            Game.setDonateBlock(true);
            promoMessage.textContent = `✅ Активирован специальный промокод! Получены все предметы и 1e9 валюты. Покупка донатов заблокирована.`;
            success = true;
        }
        if (success) {
            Game.addUsedPromo(code);
            updateMoney();
            renderInventory();
            renderShop();
            renderLimitedShop();
            renderUnitsShop();
        }
        promoInput.value = '';
    }

    // ========== РЕЖИМЫ ИГРЫ ==========
    function startMode(mode) {
        if (battleState.zombies) {
            battleState.zombies.forEach(z => clearZombieTimer(z));
        }
        battleState.unitTimers.forEach(timer => clearInterval(timer));
        battleState.unitTimers = [];

        battleState.mode = mode;
        battleState.baseHp = 5000;
        battleState.lastAttackTimes = {};

        const weaponNames = Game.getWeaponNames();
        battleState.selectedWeapon = weaponNames[0] || null;

        if (mode === 'kill25') {
            battleState.zombies = [
                ...Array(5).fill(ZOMBIES[0]), ...Array(5).fill(ZOMBIES[1]),
                ...Array(5).fill(ZOMBIES[2]), ...Array(10).fill(ZOMBIES[3])
            ].map(z => ({ ...z, currentHp: z.hp }));
            battleState.currentZombieIndex = 0;
        } else if (mode === 'farm') {
            if (Game.getMoney() < 15000) {
                alert('Недостаточно Zombie Coins для входа в режим!');
                return;
            }
            Game.deductMoney(15000);
            updateMoney();
            battleState.zombies = [{ ...ZOMBIES[0], currentHp: ZOMBIES[0].hp }];
            battleState.currentZombieIndex = 0;
        } else if (mode === 'tower') {
            battleState.waveNumber = 0;
            battleState.zombies = generateWave(0);
            battleState.waveNumber = 1;
            if (battleState.zombies.length > 0) {
                scheduleZombieAttack(battleState.zombies[0], (dmg) => {
                    battleState.baseHp -= dmg;
                    if (battleState.baseHp < 0) battleState.baseHp = 0;
                    renderTDBattle();
                });
            }
            initUnitTimers();
        }

        switchTab('battle');
        renderBattle();
    }

    function initUnitTimers() {
        const units = Game.getUnits();
        if (units.includes('Инженер')) {
            const timer = setInterval(() => {
                const weapons = Game.getWeapons();
                weapons.forEach(w => {
                    if (w.durability !== -1 && w.durability < 1000000) {
                        Game.updateWeaponDurability(w.name, w.durability + 1);
                    }
                });
                renderInventory();
            }, 60000);
            battleState.unitTimers.push(timer);
        }
        if (units.includes('Саня механик')) {
            const timer = setInterval(() => {
                if (battleState.mode === 'tower' && battleState.zombies.length > 0) {
                    const zombie = battleState.zombies[0];
                    zombie.currentHp -= 1000;
                    if (zombie.currentHp <= 0) {
                        battleState.zombies.shift();
                        Game.addMoney(zombie.reward);
                        Game.incrementZombieKill(zombie.name);
                        updateMoney();
                    }
                    renderTDBattle();
                }
            }, 30000);
            battleState.unitTimers.push(timer);
        }
    }

    function renderBattle() {
        if (!battleState.mode) return;
        if (battleState.mode === 'tower') renderTDBattle();
        else renderSimpleBattle();
    }

    function renderSimpleBattle() {
        const zombies = battleState.zombies;
        const idx = battleState.currentZombieIndex;

        if (zombies.length === 0 || idx >= zombies.length) {
            if (battleState.mode === 'farm') {
                battleState.zombies.push({ ...ZOMBIES[0], currentHp: ZOMBIES[0].hp });
                battleState.currentZombieIndex = 0;
            } else {
                battleContent.innerHTML = `<h2>🎉 Победа!</h2><button class="back-btn" id="back-from-battle">В меню</button>`;
                document.getElementById('back-from-battle')?.addEventListener('click', exitBattle);
                return;
            }
        }

        const zombie = zombies[idx];
        let weaponNames = Game.getWeaponNames();
        if (!battleState.selectedWeapon || !weaponNames.includes(battleState.selectedWeapon)) {
            battleState.selectedWeapon = weaponNames[0] || null;
        }
        if (!battleState.selectedWeapon) {
            battleContent.innerHTML = '<p>Нет оружия</p>';
            return;
        }

        const weaponData = WEAPONS.find(w => w.name === battleState.selectedWeapon);
        if (!weaponData) return;

        const now = Date.now();
        const lastAttack = battleState.lastAttackTimes[battleState.selectedWeapon] || 0;
        const canAttack = now - lastAttack >= weaponData.cooldown;

        let selectorHtml = '<div class="weapon-selector">';
        weaponNames.forEach(name => {
            const w = WEAPONS.find(w => w.name === name) || { damage: 0, cooldown: 0 };
            const last = battleState.lastAttackTimes[name] || 0;
            const remaining = Math.max(0, w.cooldown - (now - last));
            const cdClass = remaining > 0 ? 'cooldown' : '';
            const cdText = remaining > 0 ? ` (${Math.ceil(remaining/1000)}с)` : '';
            selectorHtml += `<span class="weapon-option ${battleState.selectedWeapon === name ? 'selected' : ''} ${cdClass}" data-weapon="${name}">${name} (${w.damage})${cdText}</span>`;
        });
        selectorHtml += '</div>';

        battleContent.innerHTML = `
            <div class="zombie-stats">
                <h2>${zombie.name}</h2>
                <p>❤️ ${zombie.currentHp} / ${zombie.hp}</p>
                <p>💀 Урон зомби: ${zombie.damage}</p>
            </div>
            ${selectorHtml}
            <button class="attack-btn" id="attack-btn" ${!canAttack ? 'disabled' : ''}>⚔️ АТАКОВАТЬ</button>
        `;

        document.querySelectorAll('.weapon-option').forEach(el => {
            el.addEventListener('click', (e) => {
                battleState.selectedWeapon = e.target.dataset.weapon;
                renderSimpleBattle();
            });
        });

        document.getElementById('attack-btn').addEventListener('click', () => {
            const now = Date.now();
            const last = battleState.lastAttackTimes[battleState.selectedWeapon] || 0;
            if (now - last < weaponData.cooldown) {
                alert('Оружие перезаряжается!');
                return;
            }
            battleState.lastAttackTimes[battleState.selectedWeapon] = now;
            const currentDamage = weaponData.damage;
            useWeapon(battleState.selectedWeapon);
            zombie.currentHp -= currentDamage;
            if (zombie.currentHp <= 0) {
                Game.addMoney(zombie.reward);
                Game.incrementZombieKill(zombie.name);
                battleState.currentZombieIndex++;
                updateMoney();
            }
            renderSimpleBattle();
        });
    }

    function renderTDBattle() {
        if (battleState.baseHp <= 0) {
            battleState.zombies.forEach(z => clearZombieTimer(z));
            const waves = battleState.waveNumber - 1;
            Game.setMaxWave(waves);
            battleContent.innerHTML = `<h2>💔 Поражение</h2><p>Пройдено волн: ${waves}</p><button class="back-btn" id="back-from-battle">В меню</button>`;
            document.getElementById('back-from-battle')?.addEventListener('click', exitBattle);
            return;
        }

        if (battleState.waveNumber > 1000 && battleState.zombies.length === 0) {
            Game.setMaxWave(1000);
            battleContent.innerHTML = `<h2>🏆 Абсолютная победа!</h2><button class="back-btn" id="back-from-battle">В меню</button>`;
            document.getElementById('back-from-battle')?.addEventListener('click', exitBattle);
            return;
        }

        if (battleState.zombies.length === 0) {
            battleState.zombies = generateWave(battleState.waveNumber);
            battleState.waveNumber++;
            if (battleState.zombies.length > 0) {
                scheduleZombieAttack(battleState.zombies[0], (dmg) => {
                    battleState.baseHp -= dmg;
                    if (battleState.baseHp < 0) battleState.baseHp = 0;
                    renderTDBattle();
                });
            }
        }

        const zombie = battleState.zombies[0];
        const weaponNames = Game.getWeaponNames();
        if (!battleState.selectedWeapon || !weaponNames.includes(battleState.selectedWeapon)) {
            battleState.selectedWeapon = weaponNames[0] || null;
        }
        if (!battleState.selectedWeapon) {
            battleContent.innerHTML = '<p>Нет оружия</p>';
            return;
        }
        const weaponData = WEAPONS.find(w => w.name === battleState.selectedWeapon);
        if (!weaponData) return;

        const now = Date.now();
        const lastAttack = battleState.lastAttackTimes[battleState.selectedWeapon] || 0;
        const canAttack = now - lastAttack >= weaponData.cooldown;

        let selectorHtml = '<div class="weapon-selector">';
        weaponNames.forEach(name => {
            const w = WEAPONS.find(w => w.name === name) || { damage: 0 };
            const last = battleState.lastAttackTimes[name] || 0;
            const remaining = Math.max(0, w.cooldown - (now - last));
            const cdClass = remaining > 0 ? 'cooldown' : '';
            const cdText = remaining > 0 ? ` (${Math.ceil(remaining/1000)}с)` : '';
            selectorHtml += `<span class="weapon-option ${battleState.selectedWeapon === name ? 'selected' : ''} ${cdClass}" data-weapon="${name}">${name} (${w.damage})${cdText}</span>`;
        });
        selectorHtml += '</div>';

        battleContent.innerHTML = `
            <h3>Волна ${battleState.waveNumber - 1}</h3>
            <p>🏰 База: ${battleState.baseHp}</p>
            <p>🧟 Осталось: ${battleState.zombies.length}</p>
            <div class="zombie-stats">
                <strong>${zombie.name}</strong> ❤️ ${zombie.currentHp}/${zombie.hp}
            </div>
            ${selectorHtml}
            <button class="attack-btn" id="td-attack" ${!canAttack ? 'disabled' : ''}>⚔️ Атаковать</button>
        `;

        document.querySelectorAll('.weapon-option').forEach(el => {
            el.addEventListener('click', (e) => {
                battleState.selectedWeapon = e.target.dataset.weapon;
                renderTDBattle();
            });
        });

        document.getElementById('td-attack').addEventListener('click', () => {
            const now = Date.now();
            const last = battleState.lastAttackTimes[battleState.selectedWeapon] || 0;
            if (now - last < weaponData.cooldown) {
                alert('Оружие перезаряжается!');
                return;
            }
            battleState.lastAttackTimes[battleState.selectedWeapon] = now;

            clearZombieTimer(zombie);
            const currentDamage = weaponData.damage;
            useWeapon(battleState.selectedWeapon);
            zombie.currentHp -= currentDamage;
            if (zombie.currentHp <= 0) {
                battleState.zombies.shift();
                Game.addMoney(zombie.reward);
                Game.incrementZombieKill(zombie.name);
                updateMoney();
                if (battleState.zombies.length > 0) {
                    scheduleZombieAttack(battleState.zombies[0], (dmg) => {
                        battleState.baseHp -= dmg;
                        if (battleState.baseHp < 0) battleState.baseHp = 0;
                        renderTDBattle();
                    });
                }
            } else {
                scheduleZombieAttack(zombie, (dmg) => {
                    battleState.baseHp -= dmg;
                    if (battleState.baseHp < 0) battleState.baseHp = 0;
                    renderTDBattle();
                });
            }
            renderTDBattle();
        });
    }

    function generateWave(waveNum) {
        let zombies = [];
        if (waveNum < 13) {
            const patterns = [
                [{ type: 'Зомби-страх', count: 10 }],
                [{ type: 'Зомби-страх', count: 5 }, { type: 'Зомби-силач', count: 5 }],
                [{ type: 'Зомби-страх', count: 1 }, { type: 'Зомби-силач', count: 10 }],
                [{ type: 'Зомби-страх', count: 25 }],
                [{ type: 'Зомби-хакер', count: 10 }],
                [{ type: 'Зомби-хакер', count: 15 }],
                [{ type: 'Зомби-невидимка', count: 1 }, { type: 'Зомби-хакер', count: 20 }],
                [{ type: 'Зомби-невидимка', count: 5 }, { type: 'Зомби-хакер', count: 5 }],
                [{ type: 'Зомби-хакер', count: 15 }, { type: 'Зомби-невидимка', count: 10 }],
                [{ type: 'Зомби-невидимка', count: 15 }],
                [{ type: 'Зомби-невидимка', count: 5 }, { type: 'Зомби-прыгун', count: 10 }],
                [{ type: 'Зомби-прыгун', count: 5 }],
                [{ type: 'Зомби-прыгун', count: 15 }]
            ];
            const pat = patterns[waveNum] || patterns[12];
            pat.forEach(p => {
                const zt = ZOMBIES.find(z => z.name === p.type);
                for (let i = 0; i < p.count; i++) zombies.push({ ...zt, currentHp: zt.hp });
            });
        } else if (waveNum < 35) {
            let cnt = 15 + (waveNum - 13) * 3;
            for (let i = 0; i < cnt; i++) zombies.push({ ...ZOMBIES.find(z => z.name === 'Зомби-прыгун'), currentHp: ZOMBIES.find(z => z.name === 'Зомби-прыгун').hp });
        } else if (waveNum < 100) {
            let cnt = 1 + (waveNum - 35);
            for (let i = 0; i < cnt; i++) zombies.push({ ...ZOMBIES.find(z => z.name === 'Зомби-скелет'), currentHp: ZOMBIES.find(z => z.name === 'Зомби-скелет').hp });
        } else if (waveNum < 900) {
            for (let i = 0; i < 30; i++) {
                const r = Math.floor(Math.random() * 3);
                let type = r === 0 ? 'Зомби-невидимка' : r === 1 ? 'Зомби-прыгун' : 'Зомби-скелет';
                const zt = ZOMBIES.find(z => z.name === type);
                zombies.push({ ...zt, currentHp: zt.hp });
            }
        } else {
            let cnt = 1 + (waveNum - 900);
            for (let i = 0; i < cnt; i++) zombies.push({ ...ZOMBIES.find(z => z.name === 'Big Zombie'), currentHp: ZOMBIES.find(z => z.name === 'Big Zombie').hp });
        }
        return zombies;
    }

    function clearZombieTimer(zombie) {
        if (zombie && zombie._timerId) {
            clearTimeout(zombie._timerId);
            zombie._timerId = null;
        }
    }

    function scheduleZombieAttack(zombie, onDamage) {
        if (!zombie || zombie.currentHp <= 0) return;
        clearZombieTimer(zombie);
        zombie._timerId = setTimeout(() => {
            if (zombie.currentHp > 0) {
                onDamage(zombie.damage);
                if (zombie.currentHp > 0) scheduleZombieAttack(zombie, onDamage);
            }
        }, 10000);
    }

    function useWeapon(weaponName) {
        const weapon = Game.getWeapon(weaponName);
        if (!weapon) return false;
        const wd = WEAPONS.find(w => w.name === weaponName);
        if (!wd) return false;
        if (weapon.durability !== -1) {
            let newDur = weapon.durability - 1;
            if (newDur <= 0) {
                Game.removeWeapon(weaponName);
                if (Game.getWeaponNames().length === 0) {
                    Game.addWeapon({ name: 'Нож кухонный', durability: -1 });
                }
                if (battleState.selectedWeapon === weaponName) {
                    const names = Game.getWeaponNames();
                    battleState.selectedWeapon = names[0] || null;
                }
            } else {
                Game.updateWeaponDurability(weaponName, newDur);
            }
        }
        renderInventory();
        return true;
    }

    function exitBattle() {
        if (battleState.zombies) battleState.zombies.forEach(z => clearZombieTimer(z));
        battleState.unitTimers.forEach(timer => clearInterval(timer));
        battleState.unitTimers = [];
        battleState.mode = null;
        switchTab('main');
    }

    // ========== ОБМЕН (WebRTC) ==========
    function initTrade() {
        if (!findPlayersBtn || !playerListDiv || !tradeStatus) {
            console.error('Элементы для обмена не найдены');
            return;
        }

        // Проверка поддержки WebRTC
        if (typeof RTCPeerConnection === 'undefined') {
            tradeStatus.textContent = '❌ Ваш браузер не поддерживает WebRTC. Обмен невозможен.';
            findPlayersBtn.disabled = true;
            return;
        }

        tradeStatus.textContent = '📡 Подключение к серверу...';

        // Подключение к публичному signalling-серверу (используем бесплатный сервис)
        connectToSignallingServer();

        findPlayersBtn.addEventListener('click', () => {
            peers = [];
            renderPlayerList();
            tradeStatus.textContent = '🔍 Поиск игроков...';
            
            // Отправляем запрос на поиск
            if (signallingServer && signallingServer.readyState === WebSocket.OPEN) {
                signallingServer.send(JSON.stringify({
                    type: 'find',
                    id: myId,
                    name: Game.getName()
                }));
            } else {
                tradeStatus.textContent = '❌ Нет соединения с сервером';
            }
        });

        // Кнопка отправки предложения
        if (sendOfferBtn) {
            sendOfferBtn.addEventListener('click', () => {
                if (peers.length === 0) {
                    alert('Сначала найдите игроков');
                    return;
                }
                
                const target = peers[0];
                const weapon = tradeWeaponSelect.value;
                const zombieAmt = parseInt(tradeZombieInput.value) || 0;
                const rainbowAmt = parseInt(tradeRainbowInput.value) || 0;
                
                if (weapon && !Game.hasWeapon(weapon)) {
                    alert('У вас нет такого оружия');
                    return;
                }
                if (zombieAmt > Game.getMoney()) {
                    alert('Недостаточно Zombie Coins');
                    return;
                }
                if (rainbowAmt > Game.getRainbowMoney()) {
                    alert('Недостаточно Rainbow Coins');
                    return;
                }
                
                // Отправляем предложение через signalling-сервер
                if (signallingServer && signallingServer.readyState === WebSocket.OPEN) {
                    signallingServer.send(JSON.stringify({
                        type: 'offer',
                        from: myId,
                        fromName: Game.getName(),
                        to: target.id,
                        weapon,
                        zombieAmt,
                        rainbowAmt
                    }));
                    tradeStatus.textContent = '✅ Предложение отправлено';
                    tradeOfferDiv.style.display = 'none';
                } else {
                    alert('Нет соединения с сервером');
                }
            });
        }
    }

    function connectToSignallingServer() {
        // Используем бесплатный публичный WebSocket сервер для тестирования
        // В реальном проекте лучше поднять свой сервер
        try {
            signallingServer = new WebSocket('wss://ws.postman-echo.com/raw'); // тестовый эхо-сервер
            
            signallingServer.onopen = () => {
                tradeStatus.textContent = '✅ Подключено к серверу';
                // Регистрируем себя
                signallingServer.send(JSON.stringify({
                    type: 'register',
                    id: myId,
                    name: Game.getName()
                }));
            };

            signallingServer.onmessage = (event) => {
                try {
                    const data = JSON.parse(event.data);
                    handleSignallingMessage(data);
                } catch (e) {
                    console.log('Получено не-JSON сообщение:', event.data);
                }
            };

            signallingServer.onerror = () => {
                tradeStatus.textContent = '❌ Ошибка подключения к серверу';
            };

            signallingServer.onclose = () => {
                tradeStatus.textContent = '⚠️ Соединение с сервером закрыто';
                // Пытаемся переподключиться через 3 секунды
                setTimeout(connectToSignallingServer, 3000);
            };
        } catch (e) {
            tradeStatus.textContent = '❌ Не удалось подключиться к серверу';
        }
    }

    function handleSignallingMessage(data) {
        if (data.type === 'player_list') {
            // Получен список игроков от сервера
            peers = data.players.filter(p => p.id !== myId).map(p => ({
                id: p.id,
                name: p.name
            }));
            renderPlayerList();
            if (peers.length > 0) {
                tradeStatus.textContent = `✅ Найдено игроков: ${peers.length}`;
            } else {
                tradeStatus.textContent = '❌ Никого не найдено';
            }
        } else if (data.type === 'offer') {
            // Получено предложение обмена
            pendingOffer = data;
            const accept = confirm(
                `Игрок ${data.fromName} предлагает обмен:\n` +
                `Оружие: ${data.weapon || 'нет'}\n` +
                `Zombie Coins: ${data.zombieAmt}\n` +
                `Rainbow Coins: ${data.rainbowAmt}\n\n` +
                `Принять?`
            );
            
            if (accept) {
                // Передаём предметы
                if (data.weapon) {
                    const wd = WEAPONS.find(w => w.name === data.weapon);
                    if (wd) Game.addWeapon({ name: data.weapon, durability: wd.maxDurability });
                }
                Game.addMoney(data.zombieAmt);
                Game.addRainbowMoney(data.rainbowAmt);
                
                updateMoney();
                renderInventory();
                alert('✅ Обмен совершён!');
                
                // Отправляем подтверждение
                if (signallingServer && signallingServer.readyState === WebSocket.OPEN) {
                    signallingServer.send(JSON.stringify({
                        type: 'accept',
                        from: myId,
                        to: data.from
                    }));
                }
            }
        } else if (data.type === 'accept') {
            alert('✅ Ваше предложение принято!');
        }
    }

    function renderPlayerList() {
        if (!playerListDiv) return;
        playerListDiv.innerHTML = '';
        
        if (peers.length === 0) {
            playerListDiv.innerHTML = '<p>Пока никого нет</p>';
            return;
        }
        
        peers.forEach(p => {
            const div = document.createElement('div');
            div.className = 'player-item';
            div.innerHTML = `${p.name} <button data-id="${p.id}">Выбрать</button>`;
            playerListDiv.appendChild(div);
        });
        
        playerListDiv.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                if (tradeWeaponSelect) {
                    tradeWeaponSelect.innerHTML = '<option value="">— нет —</option>';
                    Game.getWeapons().forEach(w => {
                        const opt = document.createElement('option');
                        opt.value = w.name;
                        opt.textContent = w.name;
                        tradeWeaponSelect.appendChild(opt);
                    });
                }
                if (tradeOfferDiv) tradeOfferDiv.style.display = 'block';
            });
        });
    }

    // ========== ПРОФИЛЬ ==========
    function initProfile() {
        avatarOptions.forEach(opt => {
            opt.addEventListener('click', () => {
                Game.setAvatar(opt.dataset.avatar);
                updateProfile();
            });
        });
        if (changeNameBtn) {
            changeNameBtn.addEventListener('click', () => {
                const newName = newNameInput.value.trim();
                if (newName) {
                    Game.setName(newName);
                    updateTopBarName();
                    updateProfile();
                    newNameInput.value = '';
                }
            });
        }
    }

    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    function init() {
        updateMoney();
        updateTopBarName();
        updateProfile();

        tabs.forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

        if (weaponShopContainer) weaponShopContainer.addEventListener('click', handleBuy);
        if (limitedShopContainer) limitedShopContainer.addEventListener('click', handleBuy);
        if (unitsShopContainer) unitsShopContainer.addEventListener('click', handleBuy);

        const modeButtons = {
            'kill25': () => startMode('kill25'),
            'farm': () => startMode('farm'),
            'tower': () => startMode('tower')
        };

        Object.keys(modeButtons).forEach(mode => {
            const btn = document.querySelector(`[data-mode="${mode}"]`);
            if (btn) btn.addEventListener('click', modeButtons[mode]);
        });

        if (backBtn) backBtn.addEventListener('click', exitBattle);
        
        initProfile();
        initTrade();

        renderShop();
        renderLimitedShop();
        renderInventory();
        renderUnitsShop();
    }

    // Запуск после полной загрузки DOM
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();