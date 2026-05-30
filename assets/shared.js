// ===== SHARED STATE MANAGEMENT =====
const STORAGE_KEY = 'wheelSettings';

let prizes = [...DEFAULT_PRIZES];
let spinSpeed = 5;
let currentRotation = 0;
let removeAfterSpin = false;
let guaranteeEvery = 20;
let guaranteeCounter = 20;
let guaranteeFeatureEnabled = true;

function getApiUrl(path) {
  var pathname = window.location.pathname;
  var idx = pathname.indexOf('/lucky-wheel');
  if (idx !== -1) {
    var base = pathname.substring(0, idx) + '/lucky-wheel/';
    return new URL(path, window.location.origin + base).href;
  }
  return new URL(path, window.location.origin + '/').href;
}

function generateUniqueColor(index, total) {
  const hue = Math.round((index * (360 / Math.max(total, 1))) % 360);
  return `hsl(${hue} 82% 66%)`;
}

function getSegmentClipPath(startDeg, endDeg) {
  var points = ['50% 50%'];
  var steps = 16;
  var radius = 55;
  for (var i = 0; i <= steps; i++) {
    var deg = startDeg + (endDeg - startDeg) * (i / steps);
    var x = 50 + radius * Math.sin(deg * Math.PI / 180);
    var y = 50 - radius * Math.cos(deg * Math.PI / 180);
    points.push(x + '% ' + y + '%');
  }
  return 'polygon(' + points.join(', ') + ')';
}

function applyUniquePrizeColors() {
  const total = prizes.length;
  prizes = prizes.map((prize, index) => ({ ...prize, color: generateUniqueColor(index, total) }));
}

function normalizePrize(prize, i) {
  const rawName = (prize && prize.name) ? String(prize.name) : `รางวัลที่ ${i + 1}`;
  const repairedName = repairMojibakeThai(rawName);
  const guaranteeEvery = Math.max(1, parseInt(prize && prize.guaranteeEvery, 10) || 10);
  return {
    name: repairedName,
    color: (prize && prize.color) ? prize.color : '#cccccc',
    odds: parseFloat(prize && prize.odds) || 0,
    imageUrl: (prize && prize.imageUrl) ? String(prize.imageUrl) : '',
    imageMode: (prize && prize.imageMode) === 'background' ? 'background' : 'sticker',
    imageScale: Math.max(40, Math.min(180, parseInt(prize && prize.imageScale, 10) || 100)),
    guaranteeEnabled: !!(prize && prize.guaranteeEnabled),
    guaranteeEvery,
    guaranteeCounter: Math.max(1, parseInt(prize && prize.guaranteeCounter, 10) || guaranteeEvery)
  };
}

function sanitizeGuaranteeState() {
  guaranteeEvery = Math.max(1, parseInt(guaranteeEvery, 10) || 10);
  guaranteeCounter = Math.max(1, parseInt(guaranteeCounter, 10) || guaranteeEvery);
  prizes.forEach((prize) => {
    prize.guaranteeEnabled = !!prize.guaranteeEnabled;
  });
}

function updateGuaranteeSelected(index, checked) {
  const prize = prizes[index];
  if (!prize) return;
  prize.guaranteeEnabled = !!checked;
  saveSettings(false);
  notifyToast(checked ? 'เลือกรางวัลการันตีแล้ว' : 'เอาออกจากการันตีแล้ว', prize.name || '', 'success');
}

function updateGuaranteeEvery(value) {
  guaranteeEvery = Math.max(1, parseInt(value, 10) || 1);
  guaranteeCounter = guaranteeEvery;
  saveSettings(false);
  notifyToast('อัปเดตจำนวนครั้งแล้ว', `การันตีทุก ${guaranteeEvery} ครั้ง`, 'success');
}

function setGuaranteeFeatureEnabled(enabled) {
  guaranteeFeatureEnabled = !!enabled;
  saveSettings(false);
  notifyToast(guaranteeFeatureEnabled ? 'เปิดการันตีแล้ว' : 'ปิดการันตีแล้ว', guaranteeFeatureEnabled ? 'สามารถแก้ไขรายการการันตีได้' : 'ล็อกการตั้งค่าการันตีไว้ชั่วคราว', 'success');
}

function resetGuaranteeCounter() {
  guaranteeCounter = Math.max(1, parseInt(guaranteeEvery, 10) || 1);
  saveSettings(false);
  notifyToast('รีเซ็ตการันตีแล้ว', `เริ่มนับใหม่ทุก ${guaranteeCounter} ครั้ง`, 'success');
}

function notifyToast(title, message = '', type = 'success') {
  if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
    window.showToast(title, message, type);
    return;
  }
}

function showAppModal(options = {}) {
  const {
    title = 'แจ้งเตือน',
    message = '',
    confirmText = 'ตกลง',
    cancelText = '',
    type = 'info'
  } = options;

  return new Promise((resolve) => {
    let overlay = document.getElementById('appActionModal');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.className = 'app-modal-overlay';
      overlay.id = 'appActionModal';
      overlay.innerHTML = `
        <div class="app-modal" role="dialog" aria-modal="true" aria-labelledby="appActionModalTitle">
          <div class="app-modal-mark" aria-hidden="true"></div>
          <div class="app-modal-copy">
            <h3 id="appActionModalTitle"></h3>
            <p></p>
          </div>
          <div class="app-modal-actions"></div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const modal = overlay.querySelector('.app-modal');
    const mark = overlay.querySelector('.app-modal-mark');
    const titleEl = overlay.querySelector('h3');
    const messageEl = overlay.querySelector('p');
    const actions = overlay.querySelector('.app-modal-actions');
    titleEl.textContent = title;
    messageEl.textContent = message;
    mark.className = `app-modal-mark ${type}`;
    actions.innerHTML = '';

    const close = (value) => {
      overlay.classList.add('closing');
      overlay.classList.remove('show');
      setTimeout(() => {
        overlay.classList.remove('closing');
        resolve(value);
      }, 200);
    };

    if (cancelText) {
      const cancelBtn = document.createElement('button');
      cancelBtn.type = 'button';
      cancelBtn.className = 'app-modal-btn app-modal-cancel';
      cancelBtn.textContent = cancelText;
      cancelBtn.addEventListener('click', () => close(false));
      actions.appendChild(cancelBtn);
    }

    const confirmBtn = document.createElement('button');
    confirmBtn.type = 'button';
    confirmBtn.className = 'app-modal-btn app-modal-confirm';
    confirmBtn.textContent = confirmText;
    confirmBtn.addEventListener('click', () => close(true));
    actions.appendChild(confirmBtn);

    overlay.onclick = (event) => {
      if (event.target === overlay && cancelText) close(false);
    };

    requestAnimationFrame(() => {
      overlay.classList.remove('closing');
      overlay.classList.add('show');
      confirmBtn.focus();
    });
  });
}

function showConfirmModal(title, message, confirmText = 'ยืนยัน') {
  return showAppModal({ title, message, confirmText, cancelText: 'ยกเลิก', type: 'warning' });
}

function repairMojibakeThai(text) {
  if (!text || typeof text !== 'string') return text;
  if (!/à¸|à¹|àº|Ã|Â/.test(text)) return text;
  try {
    const bytes = new Uint8Array(Array.from(text, (ch) => ch.charCodeAt(0) & 0xff));
    return new TextDecoder('utf-8').decode(bytes);
  } catch (e) {
    return text;
  }
}

function applySettingsData(data) {
  if (data && Array.isArray(data.prizes) && data.prizes.length) {
    prizes = data.prizes.map(normalizePrize);
  } else {
    prizes = [...DEFAULT_PRIZES];
  }
  spinSpeed = parseInt(data && data.spinSpeed, 10) || 5;
  removeAfterSpin = !!(data && data.removeAfterSpin);
  guaranteeEvery = Math.max(1, parseInt(data && data.guaranteeEvery, 10) || 10);
  guaranteeCounter = Math.max(1, parseInt(data && data.guaranteeCounter, 10) || guaranteeEvery);
  guaranteeFeatureEnabled = data && data.hasOwnProperty('guaranteeFeatureEnabled') ? !!data.guaranteeFeatureEnabled : true;
  if (!prizes.length) prizes = [...DEFAULT_PRIZES];
  sanitizeGuaranteeState();
  applyUniquePrizeColors();
}

function loadSettings() {
  return fetch(getApiUrl('api/load-settings') + '?t=' + Date.now())
    .then(function(response) { return response.json(); })
    .then(function(result) {
      if (result.status === 'success' && result.data) {
        applySettingsData(result.data);
      }
    });
}

function saveSettings(showAlert) {
  var data = {
    prizes: prizes,
    spinSpeed: spinSpeed,
    removeAfterSpin: removeAfterSpin,
    guaranteeEvery: guaranteeEvery,
    guaranteeCounter: guaranteeCounter,
    guaranteeFeatureEnabled: guaranteeFeatureEnabled,
    timestamp: Math.floor(Date.now() / 1000)
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  var p = fetch(getApiUrl('api/save-settings'), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(function(response) {
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }).then(function(result) {
    if (result.status !== 'success') throw new Error('Save failed');
  });
  if (showAlert) {
    p.then(function() {
      notifyToast('บันทึกตั้งค่าเรียบร้อย', 'ค่าล่าสุดพร้อมใช้งานแล้ว', 'success');
    }).catch(function() {
      notifyToast('บันทึกไม่สำเร็จ', 'เกิดข้อผิดพลาด กรุณาลองใหม่', 'error');
    });
  }
  window.dispatchEvent(new CustomEvent('wheelSettingsChanged', { detail: data }));
  return p;
}

function getTotalOdds() {
  return prizes.reduce((sum, prize) => sum + parseFloat(prize.odds || 0), 0);
}

function getWinnerByOdds() {
  const minPlayableOdds = 1;
  const eligibleTotal = prizes.reduce((sum, prize) => {
    const odds = parseFloat(prize.odds || 0);
    return odds >= minPlayableOdds ? sum + odds : sum;
  }, 0);
  if (eligibleTotal <= 0) return 0;

  let random = Math.random() * eligibleTotal;
  for (let i = 0; i < prizes.length; i++) {
    const odds = parseFloat(prizes[i].odds || 0);
    if (odds < minPlayableOdds) continue;
    random -= odds;
    if (random <= 0) return i;
  }
  return prizes.length > 0 ? 0 : -1;
}

function addPrize() {
  const prizeInput = document.getElementById('prizeInput');
  const prizeName = prizeInput.value.trim();
  if (!prizeName) {
    notifyToast('กรุณาใส่ชื่อรางวัล', 'พิมพ์ชื่อก่อนเพิ่มรายการใหม่', 'warning');
    return;
  }

  prizes.unshift({
    name: prizeName,
    color: '#000000',
    odds: 1,
    imageUrl: '',
    imageMode: 'sticker',
    imageScale: 100,
    guaranteeEnabled: false,
    guaranteeEvery: 10,
    guaranteeCounter: 10
  });

  applyUniquePrizeColors();
  prizeInput.value = '';
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof updateStats === 'function') updateStats();
  if (typeof notifyDisplayPageOfChanges === 'function') notifyDisplayPageOfChanges();
  notifyToast('เพิ่มรางวัลแล้ว', prizeName, 'success');
}

async function removePrize(index) {
  if (prizes.length <= 1) {
    showAppModal({
      title: 'ลบรายการไม่ได้',
      message: 'ต้องมีรางวัลอย่างน้อย 1 รายการในวงล้อ',
      confirmText: 'เข้าใจแล้ว',
      type: 'warning'
    });
    return;
  }
  const removedName = prizes[index] ? prizes[index].name : '';
  const confirmed = await showConfirmModal('ยืนยันการลบรางวัล', `ต้องการลบ "${removedName}" ออกจากวงล้อหรือไม่?`, 'ลบรายการ');
  if (!confirmed) {
    notifyToast('ยกเลิกการลบแล้ว', removedName, 'warning');
    return;
  }
  prizes.splice(index, 1);
  applyUniquePrizeColors();
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof updateStats === 'function') updateStats();
  if (typeof notifyDisplayPageOfChanges === 'function') notifyDisplayPageOfChanges();
  notifyToast('ลบรางวัลแล้ว', removedName, 'success');
}

function updateOdds(index, value) {
  const odds = parseFloat(value) || 0;
  prizes[index].odds = odds < 0 ? 0 : odds;
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof updateStats === 'function') updateStats();
  if (typeof notifyDisplayPageOfChanges === 'function') notifyDisplayPageOfChanges();
  notifyToast('อัปเดตอัตรารางวัลแล้ว', prizes[index] ? prizes[index].name : '', 'success');
}

function updatePrizeName(index, value) {
  var name = (value || '').trim();
  if (!name) {
    name = 'รางวัลที่ ' + (index + 1);
  }
  prizes[index].name = name;
  applyUniquePrizeColors();
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof updateStats === 'function') updateStats();
}

function movePrize(index, direction) {
  var newIndex = index + direction;
  if (newIndex < 0 || newIndex >= prizes.length) return;
  var temp = prizes[index];
  prizes[index] = prizes[newIndex];
  prizes[newIndex] = temp;
  applyUniquePrizeColors();
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof updateStats === 'function') updateStats();
}

function updateSpeed() {
  const speedInput = document.getElementById('spinSpeed');
  const speedValue = document.getElementById('speedValue');
  spinSpeed = parseInt(speedInput.value, 10);
  speedValue.textContent = spinSpeed;
  saveSettings(false);
  notifyToast('อัปเดตความเร็วแล้ว', `${spinSpeed} วินาที`, 'success');
}

function updateRemoveAfterSpin() {
  const checkbox = document.getElementById('removeAfterSpin');
  removeAfterSpin = !!(checkbox && checkbox.checked);
  saveSettings(false);
  notifyToast(removeAfterSpin ? 'เปิดตัวเลือกแล้ว' : 'ปิดตัวเลือกแล้ว', 'สุ่มแล้วเอารายการออก', 'success');
}

function resetWheelState(clearPrizeInput) {
  prizes = [...DEFAULT_PRIZES].map((p) => ({ ...p }));
  sanitizeGuaranteeState();
  applyUniquePrizeColors();
  spinSpeed = 5;
  currentRotation = 0;
  removeAfterSpin = false;
  guaranteeEvery = 20;
  guaranteeCounter = 20;

  const prizeInput = document.getElementById('prizeInput');
  const speedInput = document.getElementById('spinSpeed');
  const speedValue = document.getElementById('speedValue');
  const removeCheckbox = document.getElementById('removeAfterSpin');
  if (clearPrizeInput && prizeInput) prizeInput.value = '';
  if (speedInput) speedInput.value = 5;
  if (speedValue) speedValue.textContent = '5';
  if (removeCheckbox) removeCheckbox.checked = false;

  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof updateStats === 'function') updateStats();

  saveSettings(false);
  if (typeof notifyDisplayPageOfChanges === 'function') notifyDisplayPageOfChanges();
  notifyToast('รีเซ็ตวงล้อแล้ว', 'กลับไปใช้ค่าเริ่มต้นเรียบร้อย', 'success');
}

async function resetWheel() {
  const confirmed = await showConfirmModal('ยืนยันการรีเซ็ตวงล้อ', 'ระบบจะนำค่ารางวัลและการตั้งค่ากลับเป็นค่าเริ่มต้น', 'รีเซ็ต');
  if (confirmed) resetWheelState(false);
  else notifyToast('ยกเลิกการรีเซ็ตแล้ว', '', 'warning');
}

async function resetWheelData() {
  const confirmed = await showConfirmModal('ยืนยันการรีเซ็ตข้อมูลรายชื่อ', 'ระบบจะล้างรายชื่อปัจจุบันและกลับไปใช้ค่าเริ่มต้น', 'รีเซ็ตข้อมูล');
  if (confirmed) resetWheelState(true);
  else notifyToast('ยกเลิกการรีเซ็ตข้อมูลแล้ว', '', 'warning');
}

function updatePrizeImage(index, value) {
  prizes[index].imageUrl = (value || '').trim();
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderWheel === 'function') renderWheel();
  notifyToast('อัปเดตรูปภาพแล้ว', prizes[index] ? prizes[index].name : '', 'success');
}

function updatePrizeImageMode(index, value) {
  prizes[index].imageMode = value === 'background' ? 'background' : 'sticker';
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderWheel === 'function') renderWheel();
  notifyToast('เปลี่ยนรูปแบบรูปแล้ว', prizes[index] ? prizes[index].name : '', 'success');
}

function updatePrizeImageScale(index, value) {
  const n = parseInt(value || 100, 10);
  prizes[index].imageScale = Number.isFinite(n) ? Math.max(40, Math.min(180, n)) : 100;
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderWheel === 'function') renderWheel();
  notifyToast('ปรับขนาดรูปแล้ว', `${prizes[index] ? prizes[index].name : ''} ${prizes[index].imageScale}%`, 'success');
}

function togglePrizePreview(index) {
  var prize = prizes[index];
  if (!prize || !prize.imageUrl) return;
  showPrizeModal(index);
}

function showPrizeModal(index) {
  var prize = prizes[index];
  if (!prize || !prize.imageUrl) return;
  var overlay = document.createElement('div');
  overlay.className = 'app-modal-overlay';
  overlay.innerHTML = '<div class="app-modal" style="max-width:480px;text-align:center;background:#fff;border-radius:16px;padding:20px;box-shadow:0 20px 50px rgba(0,0,0,0.25)"><h3 style="margin:0 0 12px;font-size:15px;color:#0f172a">' + (prize.name || 'รูปตัวอย่าง') + '</h3><img src="' + prize.imageUrl + '" style="max-width:100%;max-height:70vh;border-radius:10px;object-fit:contain"><br><button onclick="this.closest(\'.app-modal-overlay\').remove()" style="margin-top:14px;padding:8px 20px;border:none;border-radius:8px;background:#2563eb;color:#fff;font-size:13px;cursor:pointer;font-weight:500">ปิด</button></div>';
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
  requestAnimationFrame(function() { overlay.classList.add('show'); });
}

function removePrizeImage(index) {
  prizes[index].imageUrl = '';
  saveSettings(false);
  if (typeof renderAdminWheel === 'function') renderAdminWheel();
  if (typeof renderPrizeList === 'function') renderPrizeList();
  if (typeof renderWheel === 'function') renderWheel();
}
