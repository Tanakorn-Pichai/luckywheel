// ===== ADMIN PAGE STATE =====

document.addEventListener('DOMContentLoaded', function() {
    setupToastSystem();
    loadCustomerFilters();

    function initAdmin() {
        renderPrizeList();
        renderGuaranteePrizeList();
        renderAdminWheel();
        updateStats();
        const removeAfterSpinCheckbox = document.getElementById('removeAfterSpin');
        if (removeAfterSpinCheckbox) removeAfterSpinCheckbox.checked = !!removeAfterSpin;
        const guaranteeInput = document.getElementById('guaranteeEvery');
        if (guaranteeInput) guaranteeInput.value = guaranteeEvery;
        updateGuaranteeRemainingDisplay();
        const speedInput = document.getElementById('spinSpeed');
        const speedValue = document.getElementById('speedValue');
        if (speedInput) speedInput.value = spinSpeed;
        if (speedValue) speedValue.textContent = spinSpeed;
        window.addEventListener('wheelSettingsChanged', function() {
                updateGuaranteeRemainingDisplay();
                updateGuaranteeToggleButton();
                const guaranteeInput = document.getElementById('guaranteeEvery');
                if (guaranteeInput) guaranteeInput.value = guaranteeEvery;
                const speedInput = document.getElementById('spinSpeed');
                const speedValue = document.getElementById('speedValue');
                if (speedInput) speedInput.value = spinSpeed;
                if (speedValue) speedValue.textContent = spinSpeed;
                if (typeof renderGuaranteePrizeList === 'function') renderGuaranteePrizeList();
            });
        updateGuaranteeToggleButton();
    }

    loadSettings().then(initAdmin);
});

function setupToastSystem() {
    window.showToast = function(title, message = '', type = 'success') {
        const stack = document.getElementById('toastStack');
        if (!stack) return;
        stack.querySelectorAll('.toast-item').forEach((item) => item.remove());
        const toast = document.createElement('div');
        toast.className = `toast-item ${type}`;
        const titleEl = document.createElement('div');
        titleEl.className = 'toast-title';
        titleEl.textContent = title;
        toast.appendChild(titleEl);
        if (message) {
            const messageEl = document.createElement('div');
            messageEl.className = 'toast-message';
            messageEl.textContent = message;
            toast.appendChild(messageEl);
        }
        stack.appendChild(toast);
        setTimeout(() => toast.remove(), 3200);
    };
}

function savePrizeSettings() {
    saveSettings(true);
    renderAdminWheel();
    if (typeof renderGuaranteePrizeList === 'function') renderGuaranteePrizeList();
    updateStats();
}

function renderPrizeList() {
    const prizeList = document.getElementById('prizeList');
    prizeList.innerHTML = '';

    const countEl = document.getElementById('prizeCount');
    if (countEl) countEl.textContent = prizes.length + ' รายการ';

    prizes.forEach((prize, index) => {
        const hasImage = !!(prize.imageUrl);
        const prizeItem = document.createElement('div');
        prizeItem.className = 'prize-item';
        prizeItem.innerHTML = `
            <div class="prize-card-head">
                <div class="prize-title-wrap">
                    <div class="prize-color" style="background-color: ${prize.color};"></div>
                    <input type="text" class="prize-name-input" value="${(prize.name || '').replace(/"/g, '&quot;')}" onchange="updatePrizeName(${index}, this.value)" maxlength="30">
                </div>
                <div class="prize-head-actions">
                    <button type="button" class="btn-reorder" onclick="movePrize(${index}, -1)" title="เลื่อนขึ้น" ${index === 0 ? 'disabled' : ''}>&#9650;</button>
                    <button type="button" class="btn-reorder" onclick="movePrize(${index}, 1)" title="เลื่อนลง" ${index === prizes.length - 1 ? 'disabled' : ''}>&#9660;</button>
                    <button type="button" class="btn-remove" onclick="removePrize(${index})">เอาออก</button>
                </div>
            </div>

            <div class="prize-card-grid">
                <label class="prize-field prize-odds">
                    <span>อัตรา</span>
                    <input type="number" min="0" step="0.1" max="1000" value="${prize.odds}" onchange="updateOdds(${index}, this.value)">
                </label>
                <label class="prize-field">
                    <span>รูปแบบรูป</span>
                    <select onchange="updatePrizeImageMode(${index}, this.value)">
                        <option value="sticker" ${(prize.imageMode || 'sticker') === 'sticker' ? 'selected' : ''}>รูปในช่อง</option>
                        <option value="background" ${(prize.imageMode || 'sticker') === 'background' ? 'selected' : ''}>เป็นพื้นหลัง</option>
                    </select>
                </label>
            </div>

            <div class="prize-media-row">
                <label class="file-upload-card">
                    <input type="file" accept="image/*" onchange="uploadPrizeImage(${index}, this)">
                    <span class="file-upload-icon">${hasImage ? '&#128247;' : '+'}</span>
                    <span class="file-upload-text">${hasImage ? 'เปลี่ยนรูป' : 'เลือกรูปจากเครื่อง'}</span>
                </label>
                ${hasImage ? '<button type="button" class="btn-preview" onclick="togglePrizePreview(' + index + ')">แสดงตัวอย่าง</button>' : ''}
                ${hasImage ? '<button type="button" class="btn-remove-img" onclick="removePrizeImage(' + index + ')">ลบรูป</button>' : ''}
                <label class="range-field">
                    <span>ขนาดรูป <strong>${prize.imageScale || 100}%</strong></span>
                    <input type="range" min="40" max="180" value="${prize.imageScale || 100}" oninput="this.closest('.range-field').querySelector('strong').textContent = this.value + '%'; updatePrizeImageScale(${index}, this.value)">
                </label>
            </div>
        `;
        prizeList.appendChild(prizeItem);
    });
}

function renderGuaranteePrizeList() {
    const guaranteeList = document.getElementById('guaranteePrizeList');
    if (!guaranteeList) return;
    guaranteeList.innerHTML = '';

    prizes.forEach((prize, index) => {
        const safeName = (typeof repairMojibakeThai === 'function')
            ? repairMojibakeThai(prize.name || '')
            : (prize.name || '');
        const item = document.createElement('label');
        item.className = 'guarantee-prize-item';
        item.innerHTML = `
            <input type="checkbox" ${prize.guaranteeEnabled ? 'checked' : ''} onchange="updateGuaranteeSelected(${index}, this.checked)">
            <span>${safeName}</span>
        `;
        guaranteeList.appendChild(item);
    });
}

function renderAdminWheel() {
    const wheel = document.getElementById('previewWheel');
    if (!wheel) return;

    wheel.innerHTML = '';
    const segmentCount = prizes.length;

    if (segmentCount <= 0) {
        wheel.innerHTML = '<div style="color: white; text-align: center;">ยังไม่มีรางวัล</div>';
        return;
    }

    const segmentDegrees = 360 / segmentCount;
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

    currentDegree = 0;
    prizes.forEach((prize, index) => {
        const midDegree = currentDegree + segmentDegrees / 2;
        const textAngle = midDegree - 90;
        const arcLength = (2 * Math.PI * labelRadius) * (segmentDegrees / 360);
        const labelWidth = Math.max(70, Math.floor(arcLength * 0.88));
        const baseFontSize = Math.max(18, Math.min(38, Math.floor(segmentDegrees * 0.9)));

        const numberDiv = document.createElement('div');
        numberDiv.className = 'number';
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
        span.style.fontSize = `${Math.max(14, Math.min(baseFontSize, fitByLength))}px`;

        if (prize.imageUrl && (prize.imageMode || 'sticker') === 'background') {
            span.style.textShadow = '0 1px 4px rgba(0,0,0,0.7), 0 0 8px rgba(0,0,0,0.4)';
            span.style.fontWeight = '700';
        }

        numberDiv.appendChild(span);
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
}

function updateStats() {
    const statsContent = document.getElementById('statsContent');
    if (!statsContent) return;
    const totalOdds = getTotalOdds();

    let statsHtml = '<div class="stats-table">';
    statsHtml += '<div class="stats-row header">';
    statsHtml += '<div>รางวัล</div><div>อัตรา</div><div>ความน่าจะเป็น</div>';
    statsHtml += '</div>';

    prizes.forEach((prize) => {
        const odds = parseFloat(prize.odds || 0);
        let probability = '-';
        if (odds > 0 && totalOdds > 0) probability = ((odds / totalOdds) * 100).toFixed(2) + '%';
        else if (odds === 0) probability = 'ไม่ใช้';
        const rowClass = odds === 0 ? 'inactive' : '';
        const safeName = (typeof repairMojibakeThai === 'function')
            ? repairMojibakeThai(prize.name || '')
            : (prize.name || '');
        statsHtml += `<div class="stats-row ${rowClass}"><div>${safeName}</div><div>${odds}</div><div>${probability}</div></div>`;
    });

    statsHtml += '</div>';
    statsHtml += `<div class="stats-footer">รวมอัตราส่วน: ${totalOdds.toFixed(2)}</div>`;
    statsContent.innerHTML = statsHtml;
}

function updateGuaranteeRemainingDisplay() {
    const el = document.getElementById('guaranteeRemaining');
    if (!el) return;
    const ge = Math.max(1, parseInt(guaranteeEvery, 10) || 1);
    const gc = Math.max(1, parseInt(guaranteeCounter, 10) || ge);
    el.textContent = `เหลือการันตีอีก ${gc} / ${ge} ครั้ง`;
}

function updateGuaranteeToggleButton() {
    const button = document.getElementById('guaranteeToggleBtn');
    const card = document.getElementById('guaranteeSettingsCard');
    if (!button) return;
    button.classList.toggle('is-on', !!guaranteeFeatureEnabled);
    button.classList.toggle('disabled', !guaranteeFeatureEnabled);
    button.setAttribute('aria-pressed', guaranteeFeatureEnabled ? 'true' : 'false');
    const label = button.querySelector('.toggle-label');
    if (guaranteeFeatureEnabled) {
        if (label) label.textContent = 'เปิดการันตี';
    } else {
        if (label) label.textContent = 'ปิดการันตี';
    }
    if (card) {
        card.classList.toggle('guarantee-disabled', !guaranteeFeatureEnabled);
        card.querySelectorAll('.guarantee-lockable input, .guarantee-lockable button').forEach((el) => {
            el.disabled = !guaranteeFeatureEnabled;
        });
    }
}

function toggleGuaranteeSection() {
    const button = document.getElementById('guaranteeToggleBtn');
    if (!button) return;
    setGuaranteeFeatureEnabled(!guaranteeFeatureEnabled);
    updateGuaranteeToggleButton();
}

async function loadCustomerFilters() {
    try {
        const response = await fetch(getApiUrl('api/customer-filters'));
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (data.status !== 'success') {
            throw new Error('api status not success');
        }
        fillSelect('filterSeller', data.filters.sellers || [], 'id', 'nickname');
        fillSelect('filterActivity', data.filters.activities || [], 'id', 'name');
        fillSelect('filterProvince', (data.filters.provinces || []).map((p) => ({ value: p, label: p })), 'value', 'label');
        fillSelect('filterPosition', (data.filters.positions || []).map((p) => ({ value: p, label: p })), 'value', 'label');
        fillSelect('filterVetmanage', (data.filters.vetmanages || []).map((p) => ({ value: p, label: p })), 'value', 'label');
        fillSelect('filterInterest', (data.filters.interests || []).map((p) => ({ value: p, label: p })), 'value', 'label');
    } catch (error) {
        setCustomerApiStatus('โหลดตัวกรองไม่ได้: ' + (error.message || 'ผิดพลาด')); 
    }
}

function fillSelect(id, items, valueKey, labelKey) {
    const select = document.getElementById(id);
    if (!select) return;
    items.forEach((item) => {
        const opt = document.createElement('option');
        opt.value = item[valueKey];
        opt.textContent = item[labelKey];
        select.appendChild(opt);
    });
}

function setCustomerApiStatus(text, isError = false) {
    const status = document.getElementById('customerApiStatus');
    if (!status) return;
    status.textContent = text;
    status.style.color = isError ? '#c53030' : '#334155';
}

async function loadCustomersToWheel(appendMode) {
    const sellerId = document.getElementById('filterSeller').value;
    const activityId = document.getElementById('filterActivity').value;
    const province = document.getElementById('filterProvince').value;
    const position = document.getElementById('filterPosition').value;
    const vetmanage = document.getElementById('filterVetmanage').value;
    const interest = document.getElementById('filterInterest').value;
    const participated = document.getElementById('filterParticipated').value;
    const completed = document.getElementById('filterCompleted').value;
    const hasPhone = document.getElementById('filterHasPhone').value;
    const hasEmail = document.getElementById('filterHasEmail').value;
    const keyword = document.getElementById('filterKeyword').value.trim();
    const limit = document.getElementById('filterLimit').value || '60';

    const confirmed = await showConfirmModal(
        appendMode ? 'ยืนยันการเพิ่มรายชื่อ' : 'ยืนยันการแทนที่รายชื่อ',
        appendMode
            ? 'ระบบจะดึงรายชื่อจาก API แล้วเพิ่มต่อจากรายการเดิมในวงล้อ'
            : 'ระบบจะดึงรายชื่อจาก API แล้วแทนที่รายการเดิมในวงล้อ',
        appendMode ? 'เพิ่มรายชื่อ' : 'แทนที่รายชื่อ'
    );
    if (!confirmed) {
        if (typeof window.showToast === 'function') window.showToast('ยกเลิกการดึงรายชื่อแล้ว', '', 'warning');
        return;
    }

    const params = new URLSearchParams();
    if (sellerId) params.append('seller_id', sellerId);
    if (activityId) params.append('activity_id', activityId);
    if (province) params.append('province', province);
    if (position) params.append('position', position);
    if (vetmanage) params.append('vetmanage', vetmanage);
    if (interest) params.append('interested', interest);
    if (participated) params.append('activity_participated', participated);
    if (completed) params.append('activity_completed', completed);
    if (hasPhone) params.append('has_phone', hasPhone);
    if (hasEmail) params.append('has_email', hasEmail);
    if (keyword) params.append('keyword', keyword);
    params.append('limit', limit);

    setCustomerApiStatus('กำลังดึงข้อมูล...');
    try {
        const response = await fetch(getApiUrl(`api/customers?${params.toString()}`));
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        if (data.status !== 'success') {
            setCustomerApiStatus('ดึงข้อมูลไม่สำเร็จ', true);
            return;
        }

        const imported = data.customers
            .filter((customer) => customer && customer.name)
            .map((customer) => ({
                name: String(customer.name).trim(),
                color: '#000000',
                odds: Math.max(1, parseInt(customer.odds, 10) || 1),
                imageUrl: '',
                imageMode: 'sticker',
                imageScale: 100
            }));

        if (!appendMode) {
            if (imported.length === 0) {
                setCustomerApiStatus('ไม่พบข้อมูลตามเงื่อนไข ใช้รายการเดิมไว้ก่อน', true);
                return;
            }
            prizes = imported;
        } else {
            prizes = prizes.concat(imported);
        }

        if (prizes.length > 300) prizes = prizes.slice(0, 300);
        if (prizes.length === 0) {
            setCustomerApiStatus('ไม่พบข้อมูลตามเงื่อนไข', true);
            return;
        }

        applyUniquePrizeColors();
        saveSettings(false);
        renderPrizeList();
        if (typeof renderGuaranteePrizeList === 'function') renderGuaranteePrizeList();
        renderAdminWheel();
        updateStats();
        setCustomerApiStatus(`ดึงสำเร็จ ${data.count} รายการ`);
        if (typeof window.showToast === 'function') window.showToast('ดึงรายชื่อสำเร็จ', `${data.count} รายการ`, 'success');
    } catch (error) {
        setCustomerApiStatus('เกิดข้อผิดพลาดในการดึงข้อมูล: ' + (error.message || 'ผิดพลาด'), true);
        if (typeof window.showToast === 'function') window.showToast('ดึงรายชื่อไม่สำเร็จ', error.message || 'เกิดข้อผิดพลาด', 'error');
    }
}

function uploadPrizeImage(index, input) {
    const file = input && input.files && input.files[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
        if (typeof window.showToast === 'function') window.showToast('ไฟล์ไม่ถูกต้อง', 'กรุณาเลือกไฟล์รูปภาพเท่านั้น', 'warning');
        return;
    }
    const reader = new FileReader();
    reader.onload = function(ev) {
        updatePrizeImage(index, ev.target.result || '');
        if (typeof window.showToast === 'function') window.showToast('อัปโหลดรูปแล้ว', 'รูปภาพถูกเพิ่มในรางวัลนี้แล้ว', 'success');
    };
    reader.onerror = function() {
        if (typeof window.showToast === 'function') window.showToast('อ่านไฟล์ไม่ได้', 'ลองเลือกรูปภาพใหม่อีกครั้ง', 'error');
    };
    reader.readAsDataURL(file);
}

function openStatsModal() {
    const modal = document.getElementById('statsModal');
    if (!modal) return;
    modal.classList.remove('closing');
    modal.classList.add('show');
}

function closeStatsModal(event) {
    if (event && event.target && event.target.id !== 'statsModal') return;
    const modal = document.getElementById('statsModal');
    if (!modal || !modal.classList.contains('show')) return;
    modal.classList.add('closing');
    modal.classList.remove('show');
    setTimeout(() => modal.classList.remove('closing'), 220);
}

// ===== TAB/WINDOW FOCUS REFRESH =====
document.addEventListener('visibilitychange', function() {
    if (document.visibilityState === 'visible') {
        loadSettings().then(function() {
            const removeAfterSpinCheckbox = document.getElementById('removeAfterSpin');
            if (removeAfterSpinCheckbox) removeAfterSpinCheckbox.checked = !!removeAfterSpin;
            const guaranteeInput = document.getElementById('guaranteeEvery');
            if (guaranteeInput) guaranteeInput.value = guaranteeEvery;
            const speedInput = document.getElementById('spinSpeed');
            const speedValue = document.getElementById('speedValue');
            if (speedInput) speedInput.value = spinSpeed;
            if (speedValue) speedValue.textContent = spinSpeed;
            updateGuaranteeRemainingDisplay();
            updateGuaranteeToggleButton();
            renderPrizeList();
            renderGuaranteePrizeList();
            renderAdminWheel();
            updateStats();
        });
    }
});
