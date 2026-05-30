<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/style.css'), ENT_QUOTES, 'UTF-8') ?>">
    <title>ตั้งค่า — Lucky Wheel</title>
    <style>
        /* ===== ADMIN APPLE OVERRIDES ===== */
        .lw-admin {
            min-height: 100vh;
            height: auto;
            padding: 20px;
            background:
                radial-gradient(circle at 18% 12%, #214f75 0%, #173f61 45%, #0a2945 72%, #051a2d 100%) !important;
            color: #0f172a;
            background-size: cover !important;
            background-repeat: no-repeat !important;
        }
        .lw-shell {
            min-height: calc(100vh - 40px);
            height: auto;
            max-width: 1380px;
            margin: 0 auto;
            display: grid;
            grid-template-columns: 190px minmax(0, 1fr);
            gap: 12px;
        }
        .lw-shell.fullscreen {
            max-width: none;
            width: 100%;
            margin: 0 auto;
            padding: 0 12px;
        }
        .lw-sidebar {
            background: rgba(255, 255, 255, 0.76) !important;
            border: 1px solid rgba(255, 255, 255, 0.46) !important;
            border-radius: 16px !important;
            padding: 10px 8px;
            height: auto;
            min-height: 0;
            display: flex;
            flex-direction: column;
            gap: 4px;
            backdrop-filter: blur(18px) saturate(150%) !important;
            -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
            box-shadow: 0 16px 42px rgba(2, 8, 23, 0.16) !important;
            position: sticky;
            top: 20px;
            align-self: start;
            scrollbar-width: none;
        }
        .lw-sidebar h2 {
            margin: 0 0 8px;
            font-size: 16px;
            color: #0f172a !important;
            padding: 0 10px;
            font-weight: 600;
        }
        .lw-sidebar a {
            text-decoration: none;
            color: #334155;
            padding: 9px 12px;
            border-radius: 8px;
            font-size: 13px;
            font-weight: 500;
            transition: all 0.2s ease;
        }
        .lw-sidebar a:hover {
            background: rgba(37, 99, 235, 0.08);
            color: #2563eb;
        }
        .lw-sidebar a.active {
            background: #2563eb !important;
            color: #fff !important;
            font-weight: 600;
        }
        .lw-sidebar a[data-menu="settings"] {
            position: relative;
        }
        .lw-sidebar-actions {
            margin-top: auto;
            display: grid;
            gap: 6px;
            padding-top: 12px;
        }
        .lw-sidebar-actions .lw-btn {
            width: 100%;
        }
        .lw-sidebar-actions .btn-reset {
            background: #ffffff !important;
            color: #0f172a !important;
            border: 1px solid #94a3b8 !important;
            border-radius: 8px !important;
            padding: 9px 12px !important;
            font-weight: 500 !important;
            font-size: 13px !important;
            box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08) !important;
        }
        .lw-sidebar-actions .btn-reset:hover {
            background: #f8fafc !important;
            border-color: #64748b;
        }
        .lw-main {
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
            min-height: 0;
        }
        .lw-shell.fullscreen .lw-main {
            gap: 16px;
        }
        .lw-topbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 10px 14px;
            border-radius: 16px !important;
            background: rgba(255, 255, 255, 0.78) !important;
            border: 1px solid rgba(255, 255, 255, 0.46) !important;
            backdrop-filter: blur(18px) saturate(150%) !important;
            -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
            box-shadow: 0 16px 42px rgba(2, 8, 23, 0.14) !important;
        }
        .lw-topbar h1 {
            font-size: 22px !important;
            font-weight: 600;
            margin: 0;
            color: #0f172a !important;
        }
        .lw-back {
            text-decoration: none;
            color: #0f172a !important;
            background: #fff !important;
            border: 1px solid #dbe3f0 !important;
            border-radius: 10px !important;
            padding: 9px 14px;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.2s ease;
        }
        .lw-back:hover {
            background: #f8fafc !important;
        }
        .lw-layout {
            display: grid;
            grid-template-columns: minmax(400px, 1fr) minmax(280px, 340px);
            grid-template-rows: 1fr;
            gap: 12px;
            flex: 1;
            min-height: 0;
        }
        .lw-layout.mode-preview {
            grid-template-columns: 1fr;
        }
        .lw-layout .lw-center {
            grid-column: 1;
            grid-row: 1;
            display: flex;
            min-height: 0;
            overflow: hidden;
        }
        .lw-layout .lw-left {
            grid-column: 1;
            grid-row: 1;
            display: flex;
            min-height: 0;
            overflow: hidden;
        }
        .lw-layout .lw-right {
            grid-column: 2;
            grid-row: 1;
            display: flex;
            min-height: 0;
            overflow: hidden;
        }
        /* Default view: center + right visible, left hidden */
        .lw-layout:not(.mode-settings):not(.mode-prizes) .lw-left {
            display: none !important;
        }
        /* mode-settings: right only (left/prizes hidden) */
        .lw-layout.mode-settings .lw-center {
            display: none !important;
        }
        .lw-layout.mode-settings .lw-left {
            display: none !important;
        }
        .lw-layout.mode-settings .lw-right {
            grid-column: 1 / 3;
            display: grid !important;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            grid-auto-rows: 1fr;
            align-items: stretch;
            gap: 12px;
            overflow: hidden;
        }
        /* mode-prizes: left only */
        .lw-layout.mode-prizes .lw-center,
        .lw-layout.mode-prizes .lw-right {
            display: none !important;
        }
        .lw-layout.mode-prizes .lw-left {
            grid-column: 1 / 3;
            display: flex !important;
        }
        /* mode-preview: center only */
        .lw-layout.mode-preview .lw-left,
        .lw-layout.mode-preview .lw-right {
            display: none !important;
        }
        .lw-layout.mode-preview .lw-center {
            grid-column: 1 / 3;
            display: flex !important;
        }
        .lw-panel {
            background: rgba(255, 255, 255, 0.78) !important;
            border: 1px solid rgba(255, 255, 255, 0.46) !important;
            border-radius: 16px !important;
            padding: 10px;
            overflow: hidden;
            min-height: 0;
            display: flex;
            flex-direction: column;
            backdrop-filter: blur(18px) saturate(150%) !important;
            -webkit-backdrop-filter: blur(18px) saturate(150%) !important;
            box-shadow: 0 18px 45px rgba(2, 8, 23, 0.14) !important;
        }
        .lw-left-scroll {
            overflow-y: auto;
            overflow-x: hidden;
            min-height: 0;
            padding-right: 4px;
            display: flex;
            flex-direction: column;
            flex: 1;
        }
        .lw-section {
            padding: 10px;
            margin-bottom: 8px;
            border: 1px solid rgba(226, 232, 240, 0.82) !important;
            border-radius: 12px;
            background: rgba(255, 255, 255, 0.62);
            box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.58);
        }
        .lw-section:last-of-type {
            border-bottom: 1px solid rgba(226, 232, 240, 0.82);
            margin-bottom: 0;
        }
        .lw-section h2 {
            font-size: 11px;
            letter-spacing: .03em;
            text-transform: uppercase;
            color: #475569 !important;
            margin-bottom: 6px;
            font-weight: 600;
        }
        .lw-left {
            display: flex;
            flex-direction: column;
            min-height: 0;
            gap: 12px;
        }
        .lw-section-grow {
            display: flex;
            flex-direction: column;
            flex: 1;
            min-height: 0;
        }
        .lw-section-grow .prize-list {
            flex: 1;
            max-height: none;
            min-height: 0;
        }
        .lw-right {
            display: flex;
            flex-direction: column;
            gap: 8px;
            min-height: 0;
            height: 100%;
            overflow-y: auto;
            max-height: none;
            padding-right: 4px;
        }
        .lw-center {
            display: flex;
            flex-direction: column;
            min-height: 0;
        }
        .lw-center .preview-wheel-container {
            display: flex;
            align-items: center;
            justify-content: center;
            flex: 1;
            min-height: 0;
            position: relative;
            padding: 30px 0;
            background: radial-gradient(circle at center, rgba(37, 99, 235, 0.03) 0%, transparent 70%);
            border-radius: 16px;
        }
        .lw-center #previewWheel.wheel {
            width: min(100%, calc(100vh - 320px));
            max-width: 520px;
            max-height: calc(100vh - 320px);
            filter: drop-shadow(0 8px 32px rgba(0, 0, 0, 0.12));
        }
        .lw-center .spinner-btn {
            display: none !important;
        }
        .lw-preview-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-bottom: 12px;
            margin-bottom: 0;
            flex-shrink: 0;
            border-bottom: 1px solid #e2e8f0;
        }
        .lw-preview-head h2 {
            margin: 0;
        }
        .lw-preview-head h2 {
            font-size: 13px;
            letter-spacing: .03em;
            text-transform: uppercase;
            color: #475569;
            margin: 0;
            font-weight: 600;
        }
        .admin-section.is-hidden,
        .settings-item.is-hidden {
            display: none !important;
        }
        .lw-layout.mode-settings .settings-item {
            display: flex;
            flex-direction: column;
            height: 100%;
            min-height: 0;
            margin-bottom: 0;
            overflow: auto;
        }
        .lw-layout.mode-settings .settings-item > :last-child {
            margin-bottom: 0;
        }
        .lw-layout.mode-settings .settings-item .guarantee-content,
        .lw-layout.mode-settings .settings-item .speed-card,
        .lw-layout.mode-settings .settings-item .option-card,
        .lw-layout.mode-settings .settings-item .lw-quick {
            margin-top: auto;
        }
        .lw-layout.mode-settings .settings-item .guarantee-content {
            margin-top: 10px;
            flex: 1;
            min-height: 0;
            display: flex;
            flex-direction: column;
        }
        .lw-layout.mode-settings .settings-item .guarantee-prize-list {
            flex: 1;
            max-height: none;
            min-height: 260px;
        }
        .settings-stack {
            display: flex;
            flex-direction: column;
            gap: 12px;
            flex: 1;
            min-height: 0;
        }
        .settings-block {
            display: grid;
            gap: 8px;
            padding: 10px;
            border: 1px solid rgba(226, 232, 240, 0.82);
            border-radius: 12px;
            background: rgba(248, 250, 252, 0.66);
        }
        .settings-block h3 {
            margin: 0;
            font-size: 11px;
            font-weight: 700;
            color: #334155;
        }
        .settings-actions-block {
            margin-top: 0;
        }
        .settings-stack .speed-card,
        .settings-stack .option-card,
        .settings-stack .lw-quick {
            margin-top: 0 !important;
        }
        /* Inputs */
        .lw-input-group {
            display: grid;
            grid-template-columns: 1fr auto;
            gap: 8px;
        }
        .lw-admin input[type="text"],
        .lw-admin input[type="number"],
        .lw-admin select {
            width: 100%;
            border: 1px solid #d6e0ee !important;
            border-radius: 8px !important;
            background: #fff !important;
            color: #0f172a !important;
            padding: 7px 10px;
            font-size: 13px;
            transition: all 0.2s ease;
        }
        .lw-admin input::placeholder {
            color: #94a3b8;
        }
        .lw-admin input:focus,
        .lw-admin select:focus {
            outline: none;
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12) !important;
        }
        .lw-admin select option {
            background: #fff;
            color: #0f172a;
        }
        /* Buttons */
        .lw-btn {
            border: 0;
            border-radius: 8px !important;
            padding: 7px 12px;
            cursor: pointer;
            font-weight: 500;
            font-size: 13px;
            transition: all 0.2s ease;
        }
        .lw-btn-primary {
            background: #2563eb !important;
            color: #fff !important;
        }
        .lw-btn-primary:hover {
            background: #1d4ed8 !important;
        }
        .lw-btn-muted {
            background: #ffffff !important;
            color: #0f172a !important;
            border: 1px solid #94a3b8 !important;
            box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08) !important;
        }
        .lw-btn-muted:hover {
            background: #f8fafc !important;
            border-color: #64748b;
        }
        /* API filter grid */
        .api-filter-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }
        .api-field {
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
        .api-field label {
            font-size: 11px;
            font-weight: 600;
            color: #475569;
            letter-spacing: 0.02em;
        }
        .api-field select,
        .api-field input {
            width: 100%;
            padding: 6px 10px;
            border-radius: 8px;
            border: 1px solid #d6e0ee;
            background: #fff;
            color: #0f172a;
            font-size: 12px;
        }
        .api-field select:focus,
        .api-field input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.12);
        }
        .api-field-small {
            grid-column: 1;
        }
        .api-field-small input {
            width: 80px;
        }
        .api-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 6px;
            margin-top: 8px;
        }
        .btn-api {
            background: linear-gradient(135deg, #2563eb, #1d4ed8) !important;
            color: #fff !important;
            border: none !important;
            padding: 7px 12px;
            font-size: 12px;
            box-shadow: 0 8px 18px rgba(37, 99, 235, 0.2);
        }
        .btn-api:hover {
            filter: brightness(1.05);
        }
        .btn-api-secondary {
            background: #e2e8f0 !important;
            color: #0f172a !important;
            border: none !important;
            padding: 7px 12px;
            font-size: 12px;
        }
        .btn-api-secondary:hover {
            background: #cbd5e1 !important;
        }
        .api-hint {
            margin-top: 6px;
            font-size: 11px;
            color: #64748b !important;
        }
        /* Speed */
        .speed-card {
            display: flex;
            align-items: center;
            gap: 12px;
            padding: 10px;
            background: rgba(248, 250, 252, 0.74);
            border: 1px solid rgba(226, 232, 240, 0.92);
            border-radius: 12px;
        }
        .speed-display {
            display: flex;
            flex-direction: column;
            align-items: center;
            min-width: 50px;
        }
        .speed-num {
            font-size: 26px;
            font-weight: 700;
            color: #2563eb;
            line-height: 1;
        }
        .speed-unit {
            font-size: 10px;
            color: #64748b;
            margin-top: 2px;
        }
        .speed-bar {
            flex: 1;
        }
        .speed-bar input[type="range"] {
            width: 100%;
            height: 7px;
            cursor: pointer;
        }
        .speed-labels {
            display: flex;
            justify-content: space-between;
            margin-top: 2px;
            font-size: 10px;
            color: #94a3b8;
        }
        /* Option card */
        .option-card {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 10px 12px;
            background: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.2s ease;
        }
        .option-card:hover {
            background: #f1f5f9;
            border-color: #cbd5e1;
        }
        .option-card input[type="checkbox"] {
            width: 16px;
            height: 16px;
            margin-top: 2px;
            accent-color: #2563eb;
            cursor: pointer;
            flex-shrink: 0;
        }
        .option-card-body {
            display: flex;
            flex-direction: column;
            gap: 1px;
        }
        .option-title {
            font-size: 12px;
            font-weight: 600;
            color: #0f172a;
        }
        .option-desc {
            font-size: 11px;
            color: #64748b;
        }
        /* Guarantee */
        .guarantee-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
        }
        .guarantee-header h2 {
            margin: 0;
        }
        .section-toggle-btn {
            border: 1px solid rgba(148, 163, 184, 0.55) !important;
            background: rgba(226, 232, 240, 0.95) !important;
            color: #475569 !important;
            padding: 3px;
            width: 54px;
            height: 30px;
            border-radius: 999px;
            cursor: pointer;
            font-size: 0;
            transition: all 0.2s ease;
            position: relative;
            flex-shrink: 0;
        }
        .section-toggle-btn:hover {
            background: rgba(203, 213, 225, 0.95) !important;
        }
        .section-toggle-btn.disabled {
            background: rgba(203, 213, 225, 0.85) !important;
            border-color: rgba(15, 23, 42, 0.08) !important;
        }
        .section-toggle-btn.is-on {
            background: linear-gradient(135deg, #2563eb, #1d4ed8) !important;
            border-color: rgba(37, 99, 235, 0.38) !important;
            box-shadow: 0 8px 18px rgba(37, 99, 235, 0.22);
        }
        .section-toggle-btn .toggle-knob {
            display: block;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 3px 9px rgba(15, 23, 42, 0.22);
            transform: translateX(0);
            transition: transform 0.2s ease;
        }
        .section-toggle-btn.is-on .toggle-knob {
            transform: translateX(24px);
        }
        .section-toggle-btn .toggle-label {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
        }
        .guarantee-count-row {
            display: flex;
            align-items: center;
            gap: 8px;
            margin-top: 8px;
        }
        .guarantee-count-row label {
            font-size: 11px;
            font-weight: 600;
            color: #475569;
            white-space: nowrap;
        }
        .guarantee-count-row input {
            width: 60px;
            padding: 6px 8px;
            border-radius: 6px;
            border: 1px solid #d6e0ee;
            background: #fff;
            color: #0f172a;
            font-size: 12px;
            text-align: center;
        }
        .guarantee-count-row input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.12);
        }
        .guarantee-hint {
            margin-top: 6px;
            padding: 6px 10px;
            font-size: 11px;
            color: #475569;
            background: #f1f5f9;
            border-radius: 6px;
            border-left: 3px solid #94a3b8;
        }
        .guarantee-content.is-collapsed {
            display: none;
        }
        .guarantee-prize-list {
            display: grid;
            grid-template-columns: 1fr;
            gap: 4px;
            margin-top: 8px;
            padding: 6px;
            border: 1px solid #e2e8f0;
            border-radius: 10px;
            background: #f8fafc;
            max-height: 200px;
            overflow-y: auto;
        }
        .guarantee-prize-item {
            display: flex;
            align-items: center;
            gap: 8px;
            font-size: 11px;
            color: #0f172a;
            padding: 6px 10px;
            border-radius: 6px;
            background: #ffffff;
            cursor: pointer;
            transition: all 0.15s ease;
            border: 1px solid transparent;
        }
        .guarantee-prize-item:hover {
            background: #eff6ff;
            border-color: #bfdbfe;
        }
        .guarantee-prize-item input[type="checkbox"] {
            width: 14px;
            height: 14px;
            accent-color: #2563eb;
            cursor: pointer;
        }
        .guarantee-remaining {
            margin-top: 8px;
            padding: 8px 12px;
            background: linear-gradient(135deg, #eff6ff, #dbeafe);
            border: 1px solid #bfdbfe;
            border-radius: 8px;
            color: #1d4ed8;
            font-size: 11px;
            font-weight: 600;
            text-align: center;
        }
        .settings-item.guarantee-disabled {
            background: rgba(226, 232, 240, 0.72);
            border-color: rgba(148, 163, 184, 0.42) !important;
            color: #64748b;
        }
        .settings-item.guarantee-disabled .guarantee-lockable {
            opacity: 0.48;
            filter: grayscale(0.75);
            pointer-events: none;
            user-select: none;
        }
        .settings-item.guarantee-disabled .guarantee-hint::after {
            content: ' (ปิดอยู่)';
            font-weight: 700;
            color: #64748b;
        }
        .toast-stack {
            position: fixed;
            left: 50%;
            top: 24px;
            transform: translateX(-50%);
            z-index: 3000;
            display: grid;
            gap: 10px;
            width: min(360px, calc(100vw - 32px));
            pointer-events: none;
        }
        .toast-item {
            display: grid;
            gap: 2px;
            padding: 12px 14px;
            border-radius: 14px;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(255, 255, 255, 0.58);
            box-shadow: 0 18px 45px rgba(2, 8, 23, 0.2);
            backdrop-filter: blur(18px) saturate(150%);
            -webkit-backdrop-filter: blur(18px) saturate(150%);
            color: #0f172a;
            transform: translateY(-10px);
            opacity: 0;
            animation: toastIn 180ms ease forwards, toastOut 180ms ease forwards 2800ms;
        }
        .toast-title {
            font-size: 13px;
            font-weight: 700;
        }
        .toast-message {
            font-size: 12px;
            color: #64748b;
        }
        .toast-item.success {
            border-left: 4px solid #2563eb;
        }
        .toast-item.warning {
            border-left: 4px solid #f59e0b;
        }
        .toast-item.error {
            border-left: 4px solid #dc2626;
        }
        @keyframes toastIn {
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes toastOut {
            to { opacity: 0; transform: translateY(-8px); }
        }
        /* Prize list */
        .add-prize-row {
            display: flex;
            gap: 8px;
        }
        .add-prize-row input {
            flex: 1;
            padding: 7px 10px;
            border: 1px solid #d6e0ee;
            border-radius: 8px;
            font-size: 12px;
            background: #fff;
            color: #0f172a;
        }
        .add-prize-row input:focus {
            outline: none;
            border-color: #3b82f6;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.12);
        }
        .add-prize-row input::placeholder {
            color: #94a3b8;
        }
        .prize-list-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 6px;
        }
        .prize-list-header h2 {
            margin: 0;
        }
        .prize-count {
            font-size: 11px;
            color: #64748b;
            background: #f1f5f9;
            padding: 2px 8px;
            border-radius: 999px;
        }
        .prize-list {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            align-items: stretch;
            gap: 10px;
            max-height: 220px;
            overflow-y: auto;
        }
        .prize-item {
            display: grid;
            gap: 8px;
            background: rgba(248, 250, 252, 0.76);
            padding: 10px;
            border-radius: 12px;
            font-size: 11px;
            color: #334155;
            border: 1px solid rgba(226, 232, 240, 0.9);
            box-shadow: 0 8px 22px rgba(15, 23, 42, 0.05);
        }
        .prize-card-head,
        .prize-title-wrap,
        .prize-media-row,
        .prize-card-grid {
            display: flex;
            align-items: center;
            gap: 8px;
        }
        .prize-card-head {
            justify-content: space-between;
        }
        .prize-title-wrap {
            min-width: 0;
            flex: 1;
        }
        .prize-card-grid {
            display: grid;
            grid-template-columns: minmax(86px, 0.45fr) minmax(130px, 1fr);
        }
        .prize-media-row {
            display: grid;
            grid-template-columns: minmax(150px, 0.55fr) minmax(180px, 1fr);
            align-items: stretch;
        }
        .prize-field,
        .range-field {
            display: grid;
            gap: 4px;
            min-width: 0;
        }
        .prize-field span,
        .range-field span {
            font-size: 10px;
            font-weight: 600;
            color: #64748b;
        }
        .range-field span {
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        .range-field strong {
            color: #2563eb;
            font-weight: 700;
        }
        .prize-item input[type="text"],
        .prize-item input[type="number"],
        .prize-item select {
            min-height: 34px;
            width: 100%;
            border-radius: 9px !important;
            background: rgba(255, 255, 255, 0.9) !important;
        }
        .prize-color {
            width: 20px;
            height: 20px;
            border-radius: 7px;
            border: 2px solid white;
            box-shadow: 0 0 4px rgba(0, 0, 0, 0.15);
            flex-shrink: 0;
        }
        .prize-name {
            flex: 1;
            font-weight: 600;
            color: #0f172a;
            font-size: 12px;
            min-width: 50px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .prize-odds {
            display: grid;
            gap: 4px;
        }
        .prize-odds input {
            width: 100%;
            padding: 6px 8px;
            border: 1px solid #d6e0ee;
            border-radius: 9px;
            background: #fff;
            color: #0f172a;
            font-size: 11px;
            text-align: center;
        }
        .prize-odds input:focus {
            outline: none;
            border-color: #3b82f6;
        }
        .prize-odds label {
            font-size: 11px;
            color: #64748b;
            font-weight: 600;
        }
        .btn-remove {
            background: rgba(254, 226, 226, 0.76);
            border: 1px solid rgba(248, 113, 113, 0.28);
            color: #dc2626;
            cursor: pointer;
            font-size: 11px;
            padding: 5px 9px;
            flex-shrink: 0;
            border-radius: 999px;
            transition: all 0.15s ease;
            font-weight: 600;
        }
        .btn-remove:hover {
            background: #fecaca;
        }
        .file-upload-card {
            position: relative;
            min-height: 54px;
            border: 1px dashed rgba(37, 99, 235, 0.42);
            border-radius: 12px;
            background: linear-gradient(180deg, rgba(239, 246, 255, 0.9), rgba(255, 255, 255, 0.72));
            color: #1d4ed8;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            padding: 10px;
            cursor: pointer;
            overflow: hidden;
            transition: border-color 0.2s ease, background 0.2s ease, transform 0.2s ease;
        }
        .file-upload-card:hover {
            border-color: #2563eb;
            background: #eff6ff;
            transform: translateY(-1px);
        }
        .file-upload-card input[type="file"] {
            position: absolute;
            inset: 0;
            opacity: 0;
            cursor: pointer;
        }
        .file-upload-icon {
            width: 24px;
            height: 24px;
            border-radius: 50%;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: #2563eb;
            color: #ffffff;
            font-size: 18px;
            font-weight: 600;
            line-height: 1;
        }
        .file-upload-text {
            font-size: 11px;
            font-weight: 700;
            color: #1d4ed8;
            white-space: nowrap;
        }
        .lw-admin input[type="range"] {
            -webkit-appearance: none;
            appearance: none;
            width: 100%;
            height: 7px;
            border-radius: 999px;
            background: linear-gradient(90deg, #2563eb, #60a5fa);
            outline: none;
            box-shadow: inset 0 1px 2px rgba(15, 23, 42, 0.16);
        }
        .lw-admin input[type="range"]::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #ffffff;
            border: 3px solid #2563eb;
            box-shadow: 0 3px 10px rgba(37, 99, 235, 0.28);
            cursor: pointer;
        }
        .lw-admin input[type="range"]::-moz-range-thumb {
            width: 18px;
            height: 18px;
            border-radius: 50%;
            background: #ffffff;
            border: 3px solid #2563eb;
            box-shadow: 0 3px 10px rgba(37, 99, 235, 0.28);
            cursor: pointer;
        }
        .lw-actions {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 8px;
        }
        .lw-quick {
            display: grid;
            grid-template-columns: 1fr;
            gap: 6px;
        }
        /* Modal */
        .lw-modal-overlay {
            position: fixed;
            inset: 0;
            background: rgba(2, 6, 23, 0.45);
            backdrop-filter: blur(6px);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
            transition: opacity 180ms ease, visibility 180ms ease;
        }
        .lw-modal-overlay.show {
            opacity: 1;
            visibility: visible;
            pointer-events: auto;
        }
        .lw-modal-overlay.closing {
            opacity: 0;
            visibility: visible;
        }
        .lw-modal {
            width: min(900px, calc(100vw - 32px));
            max-height: calc(100vh - 80px);
            background: #fff;
            border-radius: 16px;
            border: 1px solid rgba(15, 23, 42, 0.10);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.15);
            display: grid;
            grid-template-rows: auto minmax(0, 1fr);
            overflow: hidden;
            opacity: 0;
            transform: translateY(14px) scale(0.96);
            transition: transform 220ms cubic-bezier(0.2, 0.9, 0.2, 1), opacity 180ms ease;
        }
        .lw-modal-overlay.show .lw-modal {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
        .lw-modal-overlay.closing .lw-modal {
            opacity: 0;
            transform: translateY(10px) scale(0.97);
        }
        .lw-modal-head {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 14px 16px;
            border-bottom: 1px solid #e5e7eb;
        }
        .lw-modal-head h3 {
            color: #0f172a;
        }
        .lw-modal-body {
            padding: 12px 16px 16px;
            overflow: auto;
            color: #0f172a;
        }
        .lw-icon-btn {
            border: 0;
            background: #e2e8f0;
            border-radius: 10px;
            width: 34px;
            height: 34px;
            cursor: pointer;
            color: #475569;
            font-size: 14px;
            transition: all 0.2s ease;
        }
        .lw-icon-btn:hover {
            background: #cbd5e1;
            color: #0f172a;
        }
        /* Stats table */
        .stats-table {
            font-size: 13px;
        }
        .stats-row {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 15px;
            padding: 8px 0;
            border-bottom: 1px solid #eee;
            align-items: center;
            color: #334155;
        }
        .stats-row.header {
            font-weight: 700;
            color: #475569;
            border-bottom: 2px solid #e2e8f0;
            margin-bottom: 8px;
        }
        .stats-row.inactive {
            opacity: 0.5;
            color: #94a3b8;
        }
        .stats-footer {
            padding: 10px 0;
            margin-top: 10px;
            padding-top: 10px;
            border-top: 1px solid #eee;
            font-weight: 600;
            color: #475569;
            text-align: right;
        }
        /* Mobile */
        @media (max-width: 1100px) {
            .lw-admin {
                height: auto;
                min-height: 100vh;
            }
            .lw-shell {
                height: auto;
                grid-template-columns: 1fr;
            }
            .lw-sidebar {
                position: static;
            }
            .lw-layout {
                display: flex;
                flex-direction: column;
                height: auto;
            }
            .lw-layout .lw-center,
            .lw-layout .lw-left,
            .lw-layout .lw-right {
                grid-column: auto;
                grid-row: auto;
                max-height: none;
            }
            .lw-layout.mode-settings .lw-right {
                overflow: visible;
            }
            .lw-panel {
                max-height: none;
            }
            .lw-left, .lw-right {
                grid-template-rows: auto;
            }
            .lw-center #previewWheel.wheel {
                width: min(100%, 560px);
                max-height: none;
            }
            .lw-layout.mode-settings .lw-right {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
            .lw-layout.mode-settings .settings-item {
                height: auto;
                overflow: visible;
            }
            .prize-card-grid,
            .prize-media-row,
            .api-actions {
                grid-template-columns: 1fr;
            }
            .file-upload-text {
                white-space: normal;
                text-align: center;
            }
        }

        @media (max-width: 980px) {
            .prize-list {
                grid-template-columns: repeat(2, minmax(0, 1fr));
            }
        }

        @media (max-width: 640px) {
            .prize-list {
                grid-template-columns: 1fr;
            }
            .lw-layout.mode-settings .lw-right {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body class="lw-admin">
    <div class="lw-shell fullscreen">
        <!-- Sidebar -->
        <aside class="lw-sidebar">
            <h2>Lucky Wheel</h2>
            <a href="#" class="active" data-menu="preview">ตัวอย่างวงล้อ</a>
            <a href="#" data-menu="settings">ตั้งค่าเสริม</a>
            <a href="#" data-menu="prizes">รายการรางวัล</a>
            <div class="lw-sidebar-actions">
                <button onclick="resetWheel()" class="lw-btn btn-reset">รีเซ็ต</button>
            </div>
        </aside>

        <!-- Main -->
        <main class="lw-main">
            <!-- Top bar -->
            <div class="lw-topbar">
                <h1>ตั้งค่าวงล้อสุ่ม</h1>
                <a href="<?= htmlspecialchars(url('index.php/lucky-wheel/home'), ENT_QUOTES, 'UTF-8') ?>" class="lw-back">← กลับหน้าหลัก</a>
            </div>

            <!-- Layout -->
            <div class="lw-layout">

                <!-- Center: Preview wheel -->
                <div class="lw-panel lw-center preview-panel admin-section" data-section="preview">
                    <div class="lw-preview-head">
                        <h2>ตัวอย่างวงล้อ</h2>
                    </div>
                    <div class="preview-wheel-container">
                        <div class="spinner-btn"></div>
                        <div class="wheel" id="previewWheel"></div>
                    </div>
                </div>

                <!-- Left: Prize list -->
                <div class="lw-panel lw-left" data-section="prizes">
                    <div class="lw-left-scroll">
                        <div class="lw-section">
                            <h2>เพิ่มรางวัลใหม่</h2>
                            <div class="add-prize-row">
                                <input type="text" id="prizeInput" placeholder="พิมพ์ชื่อรางวัล..." maxlength="20">
                                <button class="lw-btn lw-btn-primary" onclick="addPrize()">+ เพิ่ม</button>
                            </div>
                        </div>
                        <div class="lw-section lw-section-grow">
                            <div class="prize-list-header">
                                <h2>รางวัลและอัตราส่วน</h2>
                                <span class="prize-count" id="prizeCount"></span>
                            </div>
                            <div id="prizeList" class="prize-list"></div>
                        </div>
                    </div>
                </div>

                <!-- Right: Settings -->
                <div class="lw-panel lw-right" data-section="settings">

                    <!-- API -->
                    <div class="lw-section settings-item" data-subsection="api">
                        <h2>ดึงรายชื่อจากลูกค้า API</h2>
                        <div class="api-filter-grid">
                            <div class="api-field">
                                <label>ผู้ขาย</label>
                                <select id="filterSeller"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>กิจกรรม</label>
                                <select id="filterActivity"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>จังหวัด</label>
                                <select id="filterProvince"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>ตำแหน่ง</label>
                                <select id="filterPosition"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>VetManage</label>
                                <select id="filterVetmanage"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>ความสนใจ</label>
                                <select id="filterInterest"><option value="">ทั้งหมด</option></select>
                            </div>
                            <div class="api-field">
                                <label>เข้าร่วมกิจกรรม</label>
                                <select id="filterParticipated">
                                    <option value="">ทั้งหมด</option>
                                    <option value="1">เข้าร่วมแล้ว</option>
                                    <option value="0">ยังไม่เข้าร่วม</option>
                                </select>
                            </div>
                            <div class="api-field">
                                <label>ทำกิจกรรมสำเร็จ</label>
                                <select id="filterCompleted">
                                    <option value="">ทั้งหมด</option>
                                    <option value="1">สำเร็จแล้ว</option>
                                    <option value="0">ยังไม่สำเร็จ</option>
                                </select>
                            </div>
                            <div class="api-field">
                                <label>เบอร์โทร</label>
                                <select id="filterHasPhone">
                                    <option value="">ทั้งหมด</option>
                                    <option value="1">มีเบอร์โทร</option>
                                    <option value="0">ไม่มีเบอร์โทร</option>
                                </select>
                            </div>
                            <div class="api-field">
                                <label>อีเมล</label>
                                <select id="filterHasEmail">
                                    <option value="">ทั้งหมด</option>
                                    <option value="1">มีอีเมล</option>
                                    <option value="0">ไม่มีอีเมล</option>
                                </select>
                            </div>
                            <div class="api-field">
                                <label>ค้นหา</label>
                                <input type="text" id="filterKeyword" placeholder="ชื่อ/นามสกุล/เบอร์/อีเมล/สถานพยาบาล">
                            </div>
                            <div class="api-field api-field-small">
                                <label>จำกัด</label>
                                <input type="number" id="filterLimit" min="1" max="300" value="60">
                            </div>
                        </div>
                        <div class="api-actions">
                            <button type="button" class="lw-btn btn-api" onclick="loadCustomersToWheel(false)">ดึงรายชื่อแบบแทนที่</button>
                            <button type="button" class="lw-btn btn-api-secondary" onclick="loadCustomersToWheel(true)">เพิ่มต่อจากของเดิม</button>
                        </div>
                        <p class="api-hint" id="customerApiStatus">ยังไม่ดึงข้อมูล</p>
                    </div>

                    <!-- Guarantee -->
                    <div class="lw-section settings-item" data-subsection="guarantee" id="guaranteeSettingsCard">
                        <div class="guarantee-header">
                            <h2>การันตีรางวัล</h2>
                            <button type="button" class="section-toggle-btn" onclick="toggleGuaranteeSection()" id="guaranteeToggleBtn" aria-pressed="true" aria-label="เปิดหรือปิดการันตี">
                                <span class="toggle-knob" aria-hidden="true"></span>
                                <span class="toggle-label">เปิดการันตี</span>
                            </button>
                        </div>
                        <div class="guarantee-lockable">
                        <div class="guarantee-count-row">
                            <label>ทุกๆ</label>
                            <input type="number" id="guaranteeEvery" min="1" max="9999" value="20" onchange="updateGuaranteeEvery(this.value)">
                            <label>ครั้ง</label>
                            <button type="button" class="lw-btn lw-btn-muted" onclick="resetGuaranteeCounter()" style="margin-left:auto;">รีเซ็ต</button>
                        </div>
                        <p class="guarantee-hint">เมื่อครบจำนวนครั้งที่กำหนด ระบบจะสุ่มออกรางวัลที่เลือกไว้ด้านล่าง</p>
                        <div id="guaranteeContent" class="guarantee-content">
                            <div id="guaranteePrizeList" class="guarantee-prize-list"></div>
                            <div id="guaranteeRemaining" class="guarantee-remaining"></div>
                        </div>
                        </div>
                    </div>

                    <!-- Spin settings -->
                    <div class="lw-section settings-item settings-combo-card" data-subsection="others">
                        <h2>ตั้งค่าการสุ่ม</h2>
                        <div class="settings-stack">
                            <div class="settings-block">
                                <h3>ความเร็วการหมุน</h3>
                                <div class="speed-card">
                                    <div class="speed-display">
                                        <span class="speed-num" id="speedValue">5</span>
                                        <span class="speed-unit">วินาที</span>
                                    </div>
                                    <div class="speed-bar">
                                        <input type="range" id="spinSpeed" min="1" max="20" value="5" oninput="updateSpeed()">
                                        <div class="speed-labels">
                                            <span>เร็ว</span>
                                            <span>ช้า</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div class="settings-block">
                                <h3>ตัวเลือกการสุ่ม</h3>
                                <label class="option-card">
                                    <input type="checkbox" id="removeAfterSpin" onchange="updateRemoveAfterSpin()">
                                    <div class="option-card-body">
                                        <span class="option-title">สุ่มแล้วเอารายการออก</span>
                                        <span class="option-desc">เมื่อสุ่มได้รางวัลแล้ว จะนำรางวัลนั้นออกจากวงล้ออัตโนมัติ</span>
                                    </div>
                                </label>
                            </div>

                            <div class="settings-block settings-actions-block">
                                <h3>จัดการข้อมูล</h3>
                                <div class="lw-quick">
                                    <button type="button" class="lw-btn lw-btn-muted" onclick="openStatsModal()">สถิติรางวัล</button>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </main>
    </div>

    <!-- Stats Modal -->
    <div class="lw-modal-overlay" id="statsModal" onclick="closeStatsModal(event)">
        <div class="lw-modal" onclick="event.stopPropagation()">
            <div class="lw-modal-head">
                <h3 style="margin:0; font-size: 16px; font-weight: 600;">สถิติการออกรางวัล</h3>
                <button class="lw-icon-btn" type="button" onclick="closeStatsModal()">✕</button>
            </div>
            <div class="lw-modal-body">
                <div id="statsContent"></div>
            </div>
        </div>
    </div>

    <div class="toast-stack" id="toastStack" aria-live="polite" aria-atomic="true"></div>

    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/default-prizes.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/shared.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/admin.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
    <script>
        function showAdminSection(sectionName) {
            const layout = document.querySelector('.lw-layout');
            if (layout) {
                layout.classList.toggle('mode-preview', sectionName === 'preview');
                layout.classList.toggle('mode-settings', sectionName === 'settings');
                layout.classList.toggle('mode-prizes', sectionName === 'prizes');
            }
            /* Visibility is now controlled entirely by CSS mode classes */
            document.querySelectorAll('.lw-sidebar a[data-menu]').forEach(function(link) {
                link.classList.toggle('active', link.dataset.menu === sectionName);
            });
            const shell = document.querySelector('.lw-shell');
            if (shell) shell.classList.add('fullscreen');
        }

        document.querySelectorAll('.lw-sidebar a[data-menu]').forEach(function(link) {
            link.addEventListener('click', function(event) {
                event.preventDefault();
                showAdminSection(link.dataset.menu);
            });
        });

        showAdminSection('preview');
    </script>
</body>
</html>
