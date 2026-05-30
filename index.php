<!DOCTYPE html>
<html lang="th">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/style.css'), ENT_QUOTES, 'UTF-8') ?>">
    <title>วงล้อสุ่ม - Lucky Wheel</title>
</head>
<body class="display-page">
    <div class="display-container">
        <div class="display-header">
            <div class="header-top">
                <a href="<?= htmlspecialchars(url('index.php/lucky-wheel/home'), ENT_QUOTES, 'UTF-8') ?>" class="back-button">← กลับ</a>
                <h1>วงล้อสุ่ม</h1>
                <div class="header-spacer"></div>
            </div>
        </div>

        <div class="wheel-display">
            <div class="wheel-pointer" aria-hidden="true"></div>
            <div class="spinner-btn"></div>
            <div class="wheel" id="wheel"></div>
            <div class="result-display" id="resultDisplay"></div>
        </div>

        <div class="display-info">
            <p>กดปุ่มหรือกด SPACE เพื่อหมุนวงล้อ</p>
        </div>
    </div>

    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/default-prizes.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/shared.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
    <script src="<?= htmlspecialchars(url('index.php/lucky-wheel/asset/display.js'), ENT_QUOTES, 'UTF-8') ?>"></script>
</body>
</html>

