// ===== DISPLAY PAGE STATE =====
let isSpinning = false;
let lastUpdateTime = 0;
let resultFadeTimer = null;
let resultResetTimer = null;
let pendingRemoveIndex = null;
let guaranteeOddsBackup = null;

function launchConfetti() {
    const host = document.querySelector('.wheel-display') || document.body;
    const resultDisplay = document.getElementById('resultDisplay');
    if (!host) return;
    const colors = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ffffff'];
    const hostRect = host.getBoundingClientRect();
    const resultRect = resultDisplay ? resultDisplay.getBoundingClientRect() : hostRect;
    const centerX = (resultRect.left - hostRect.left) + (resultRect.width / 2);
    const centerY = (resultRect.top - hostRect.top) + (resultRect.height / 2);

    for (let burst = 0; burst < 3; burst++) {
        for (let i = 0; i < 34; i++) {
            const p = document.createElement('span');
            p.className = 'confetti-piece';
            const angle = Math.random() * Math.PI * 2;
            const radius = 35 + Math.random() * 110;
            const startX = centerX + Math.cos(angle) * radius;
            const startY = centerY + Math.sin(angle) * radius;
            p.style.left = `${startX}px`;
            p.style.top = `${startY}px`;
            const burstDistance = 120 + Math.random() * 220;
            p.style.setProperty('--dx', `${Math.cos(angle) * burstDistance}px`);
            p.style.setProperty('--dy', `${Math.sin(angle) * burstDistance}px`);
            p.style.setProperty('--spin', `${220 + Math.random() * 420}deg`);
            p.style.setProperty('--duration', `${900 + Math.random() * 500}ms`);
            p.style.background = colors[Math.floor(Math.random() * colors.length)];
            p.style.animationDelay = `${burst * 120 + Math.random() * 220}ms`;
            host.appendChild(p);
            setTimeout(() => p.remove(), 3200);
        }
    }
}

// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', function() {
    loadSettings().then(function() {
        renderWheel();
        setupSpinButton();
        startPollingSettings();
    });
});

// ===== POLL SETTINGS FROM SERVER =====
let lastKnownTimestamp = 0;

function startPollingSettings() {
    setInterval(function() {
        if (isSpinning) return;
        fetch(getApiUrl('api/load-settings') + '?t=' + Date.now())
            .then(function(response) { return response.json(); })
            .then(function(result) {
                if (result.status === 'success' && result.data) {
                    var ts = parseInt(result.data.timestamp, 10) || 0;
                    if (ts > lastKnownTimestamp && lastKnownTimestamp !== 0) {
                        applySettingsData(result.data);
                        renderWheel();
                        updateGuaranteeDisplay();
                    }
                    lastKnownTimestamp = ts;
                }
            })
            .catch(function() {});
    }, 3000);
}

function updateGuaranteeDisplay() {
    const ge = Math.max(1, parseInt(guaranteeEvery, 10) || 1);
    const gc = Math.max(1, parseInt(guaranteeCounter, 10) || ge);
}

// ===== NOTIFICATION FUNCTION =====
function notifyDisplayPageOfChanges() {
    // This is called from admin when making changes
    // Display page will auto-detect via event listener
}


// ===== WHEEL RENDERING =====
function renderWheel() {
    const wheel = document.getElementById('wheel');
    if (!wheel) return;
    wheel.innerHTML = '';

    const totalOdds = getTotalOdds();
    const segmentCount = prizes.length;
    
    if (segmentCount <= 0) {
        wheel.innerHTML = '<div style="color: white; text-align: center;">ยังไม่มีรางวัล</div>';
        return;
    }
    const segmentDegrees = 360 / segmentCount;
    
    // Create conic gradient colors
    let conicStops = [];
    let currentDegree = 0;

    prizes.forEach((prize) => {
        conicStops.push(`${prize.color} ${currentDegree}deg ${currentDegree + segmentDegrees}deg`);
        currentDegree += segmentDegrees;
    });

    wheel.style.background = `conic-gradient(from 0deg, ${conicStops.join(', ')})`;
    wheel.style.border = '18px solid #7b4728';
    wheel.style.outline = '6px solid #b17245';
    wheel.style.boxShadow = '0 20px 45px rgba(0, 0, 0, 0.38)';
    const wheelSize = wheel.clientWidth || 700;
    const wheelRadius = wheelSize / 2;
    const labelRadiusBase = Math.floor(wheelRadius * 0.62);
    const labelRadius = prizes.length <= 2
        ? Math.floor(labelRadiusBase * 0.72)
        : labelRadiusBase;
// Create number segments positioned around the wheel
    currentDegree = 0;
    prizes.forEach((prize, index) => {
        const midDegree = currentDegree + segmentDegrees / 2;
        const textAngle = midDegree - 90;
        const arcLength = (2 * Math.PI * labelRadius) * (segmentDegrees / 360);
        const labelWidth = Math.max(70, Math.floor(arcLength * 0.88));
        const baseFontSize = Math.max(18, Math.min(38, Math.floor(segmentDegrees * 0.9)));
        const numberDiv = document.createElement('div');
        numberDiv.className = 'number';
        numberDiv.style.setProperty('--i', index + 1);
        numberDiv.style.setProperty('--angle', `${textAngle}deg`);
        numberDiv.style.transform = `rotate(${textAngle}deg)`;

        const span = document.createElement('span');
        const prizeName = (typeof repairMojibakeThai === 'function')
            ? repairMojibakeThai(prize.name || '')
            : (prize.name || '');
        span.textContent = prizeName;
        span.style.transform = `translateX(${labelRadius}px)`;
        span.style.width = `${labelWidth}px`;
        span.style.maxWidth = `${labelWidth}px`;
        const nameLength = prizeName.trim().length || 1;
        const fitByLength = Math.floor((labelWidth * 1.7) / nameLength);
        const labelFontSize = Math.max(14, Math.min(baseFontSize, fitByLength));
        span.style.fontSize = `${labelFontSize}px`;

        if (prize.imageUrl && (prize.imageMode || 'sticker') === 'background') {
            span.style.textShadow = '0 1px 4px rgba(0,0,0,0.7), 0 0 8px rgba(0,0,0,0.4)';
            span.style.fontWeight = '700';
        }

        numberDiv.appendChild(span);

        if (prize.imageUrl && !isSpinning) {
            numberDiv.style.cursor = 'pointer';
            numberDiv.addEventListener('click', (function(idx) {
                return function(e) {
                    e.stopPropagation();
                    showPrizeModal(idx);
                };
            })(index));
        }

        wheel.appendChild(numberDiv);

        if (prize.imageUrl) {
            const mode = prize.imageMode || 'sticker';
            const scale = parseInt(prize.imageScale || 100, 10);

            if (mode === 'background') {
                var midAngle = currentDegree + segmentDegrees / 2;
                var clipPath = getSegmentClipPath(currentDegree, currentDegree + segmentDegrees);
                var posRadius = 28;
                var posX = 50 + posRadius * Math.sin(midAngle * Math.PI / 180);
                var posY = 50 - posRadius * Math.cos(midAngle * Math.PI / 180);
                var imgSize = Math.max(28, Math.min(50, 100 * segmentDegrees * Math.PI / 180 / 2));
                var imgScaled = imgSize * (scale / 100);
                const bgDiv = document.createElement('div');
                bgDiv.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;pointer-events:none;clip-path:' + clipPath + ';';
                const bgImg = document.createElement('img');
                bgImg.src = prize.imageUrl;
                bgImg.alt = prizeName;
                bgImg.style.cssText = 'position:absolute;top:' + posY + '%;left:' + posX + '%;width:' + imgScaled + '%;height:' + imgScaled + '%;object-fit:contain;transform:translate(-50%,-50%) rotate(' + midAngle + 'deg);opacity:0.5;';
                bgDiv.appendChild(bgImg);
                wheel.appendChild(bgDiv);
            } else {
                const imageDiv = document.createElement('div');
                imageDiv.className = 'number';
                imageDiv.style.transform = `rotate(${textAngle}deg)`;
                const img = document.createElement('img');
                img.src = prize.imageUrl;
                img.alt = prizeName;
                img.style.position = 'absolute';
                img.style.pointerEvents = 'none';
                img.style.objectFit = 'contain';
                img.style.opacity = '1';
                img.style.borderRadius = '8px';
                const imageRadius = 185;
                const segmentArc = (2 * Math.PI * imageRadius) * (segmentDegrees / 360);
                const maxSlot = Math.max(36, Math.floor(segmentArc * 0.7));
                const baseSize = Math.floor(maxSlot * (scale / 100));
                const finalSize = Math.max(28, Math.min(baseSize, maxSlot));
                img.style.transform = `translateX(${imageRadius}px) rotate(${-textAngle}deg)`;
                img.style.width = `${finalSize}px`;
                img.style.height = `${finalSize}px`;
                imageDiv.appendChild(img);
                wheel.appendChild(imageDiv);
            }
        }

        currentDegree += segmentDegrees;
    });
    // update guarantee display if present
    updateGuaranteeDisplay();
}

// ===== SPIN FUNCTIONALITY =====
function setupSpinButton() {
    const spinBtn = document.querySelector('.spinner-btn');
    if (spinBtn) {
        spinBtn.addEventListener('click', spinWheel);
    }
    const pointer = document.querySelector('.wheel-pointer');
    if (pointer) {
        pointer.style.cursor = 'pointer';
        pointer.addEventListener('click', spinWheel);
    }
}

function getPointedPrizeIndex(rotationDeg) {
    if (!prizes.length) return 0;
    const segmentDegrees = 360 / prizes.length;
    const normalized = ((rotationDeg % 360) + 360) % 360;
    const pointedAngle = (360 - normalized) % 360;
    return Math.floor(pointedAngle / segmentDegrees) % prizes.length;
}

function findNextPlayableIndex(startIndex) {
    const minPlayableOdds = 1;
    for (let i = 0; i < prizes.length; i++) {
        const idx = (startIndex + i) % prizes.length;
        if (parseFloat(prizes[idx].odds || 0) >= minPlayableOdds) return idx;
    }
    return startIndex;
}

function getRotationToCenterIndex(fromRotation, index) {
    const segmentDegrees = 360 / prizes.length;
    const targetOnSegment = (segmentDegrees * index) + (segmentDegrees * 0.62);
    const pointerAngle = 0;
    const normalizedFrom = ((fromRotation % 360) + 360) % 360;
    const desiredRotation = ((pointerAngle - targetOnSegment) % 360 + 360) % 360;
    const deltaToTarget = ((desiredRotation - normalizedFrom) % 360 + 360) % 360;
    return fromRotation + deltaToTarget;
}


function backupOddsForGuarantee() {
    guaranteeOddsBackup = prizes.map((prize) => parseFloat(prize.odds || 0));
}

function restoreOddsAfterGuarantee() {
    if (!Array.isArray(guaranteeOddsBackup)) return;
    prizes.forEach((prize, index) => {
        if (typeof guaranteeOddsBackup[index] === 'number') {
            prize.odds = guaranteeOddsBackup[index];
        }
    });
    guaranteeOddsBackup = null;
}

function prepareGuaranteeOdds() {
    guaranteeEvery = Math.max(1, parseInt(guaranteeEvery, 10) || 1);
    guaranteeCounter = Math.max(1, parseInt(guaranteeCounter, 10) || guaranteeEvery);

    if (!guaranteeFeatureEnabled) {
        return false;
    }

    if (guaranteeCounter > 1) {
        guaranteeCounter -= 1;
        return false;
    }

    const selectedIndexes = prizes
        .map((prize, index) => ({ prize, index }))
        .filter(({ prize }) => prize.guaranteeEnabled)
        .map(({ index }) => index);

    guaranteeCounter = guaranteeEvery;
    if (!selectedIndexes.length) return false;

    backupOddsForGuarantee();
    prizes.forEach((prize) => {
        prize.odds = prize.guaranteeEnabled ? 100 : 0;
    });
    return true;
}

function naturalEaseOut(t) {
    var inv = 1 - t;
    return 1 - inv * inv * inv * inv * inv;
}

function spinWheel() {
    if (isSpinning) return;
    isSpinning = true;

    loadSettings().then(function() {
        doSpin();
    }).catch(function() {
        isSpinning = false;
    });
}

function doSpin() {
    if (removeAfterSpin && pendingRemoveIndex !== null && prizes[pendingRemoveIndex]) {
        prizes.splice(pendingRemoveIndex, 1);
        applyUniquePrizeColors();
        renderWheel();
        pendingRemoveIndex = null;
    }

    var wheel = document.getElementById('wheel');
    var resultDisplay = document.getElementById('resultDisplay');
    var guaranteeTriggered = prepareGuaranteeOdds();
    var totalOdds = getTotalOdds();

    if (totalOdds <= 0) {
        showAppModal({
            title: 'ยังไม่มีรางวัล',
            message: 'เพิ่มรายการรางวัลหรือกำหนดอัตราสุ่มก่อนเริ่มหมุนวงล้อ',
            confirmText: 'เข้าใจแล้ว',
            type: 'warning'
        });
        return;
    }

    isSpinning = true;

    if (resultFadeTimer) {
        clearTimeout(resultFadeTimer);
        resultFadeTimer = null;
    }
    if (resultResetTimer) {
        clearTimeout(resultResetTimer);
        resultResetTimer = null;
    }

    resultDisplay.classList.remove('show');
    resultDisplay.classList.remove('fade-out');

    var guaranteeSelected = false;
    var randomIndex = getWinnerByOdds();
    if (guaranteeTriggered) {
        guaranteeSelected = true;
    } else {
        randomIndex = findNextPlayableIndex(randomIndex);
    }

    var segmentDegrees = 360 / prizes.length;
    var segmentStart = segmentDegrees * randomIndex;
    var edgePadding = segmentDegrees * 0.12;
    var randomInSegment = edgePadding + (Math.random() * (segmentDegrees - edgePadding * 2));
    var targetOnSegment = segmentStart + randomInSegment;
    var pointerAngle = 0;
    var normalizedCurrent = ((currentRotation % 360) + 360) % 360;
    var desiredRotation = ((pointerAngle - targetOnSegment) % 360 + 360) % 360;
    var deltaToTarget = ((desiredRotation - normalizedCurrent) % 360 + 360) % 360;
    var extraSpins = Math.max(12, Math.round(spinSpeed * 1.5) + Math.floor(Math.random() * 9)) * 360;
    var totalDegrees = extraSpins + deltaToTarget;
    var targetRotation = currentRotation + totalDegrees;
    var startRotation = currentRotation;
    var duration = spinSpeed * 1000;
    var startTime = performance.now();

    wheel.style.transition = 'none';

    var lastAngle = startRotation;
    var velocity = 0;

    function animate(now) {
        var elapsed = now - startTime;
        var progress = Math.min(elapsed / duration, 1);
        var eased = naturalEaseOut(progress);
        var currentDeg = startRotation + totalDegrees * eased;

        velocity = currentDeg - lastAngle;
        lastAngle = currentDeg;

        wheel.style.transform = 'rotate(' + currentDeg + 'deg)';

        if (progress < 1) {
            requestAnimationFrame(animate);
        } else {
            currentRotation = targetRotation;

            setTimeout(function() {
                var finalIndex = guaranteeSelected ? randomIndex : getPointedPrizeIndex(currentRotation);
                var winningPrize = prizes[finalIndex];
                if (!winningPrize) {
                    isSpinning = false;
                    return;
                }
                resultDisplay.innerHTML = ' ' + winningPrize.name + ' ';
                resultDisplay.classList.remove('fade-out');
                resultDisplay.classList.add('show');
                launchConfetti();

                if (guaranteeSelected) {
                    restoreOddsAfterGuarantee();
                }
                saveSettings(false).then(function() {
                    if (removeAfterSpin) {
                        pendingRemoveIndex = finalIndex;
                    } else {
                        pendingRemoveIndex = null;
                    }
                    isSpinning = false;
                }).catch(function() {
                    if (removeAfterSpin) {
                        pendingRemoveIndex = finalIndex;
                    } else {
                        pendingRemoveIndex = null;
                    }
                    isSpinning = false;
                });

                resultFadeTimer = setTimeout(function() {
                    resultDisplay.classList.add('fade-out');
                }, 5000);

                resultResetTimer = setTimeout(function() {
                    resultDisplay.classList.remove('show');
                    resultDisplay.classList.remove('fade-out');
                }, 5800);
            }, 200);
        }
    }

    requestAnimationFrame(animate);
}

// ===== KEYBOARD SHORTCUT =====
document.addEventListener('keydown', function(event) {
    if (event.code === 'Space' && !isSpinning) {
        event.preventDefault();
        spinWheel();
    }
});

// ===== TAB/WINDOW FOCUS REFRESH =====
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible' && !isSpinning) {
        loadSettings().then(function() {
            renderWheel();
        });
    }
});









