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
    <style>
        .home-page {
            min-height: 100vh;
            margin: 0;
            font-family: 'Prompt', sans-serif;
            color: #1d1d1f;
            background:
                radial-gradient(1100px 500px at -20% -30%, rgba(255, 255, 255, 0.72), transparent 65%),
                radial-gradient(900px 420px at 120% -25%, rgba(229, 231, 235, 0.5), transparent 62%),
                linear-gradient(180deg, #f7f7f8 0%, #ededf0 100%) !important;
            background-color: #ededf0 !important;
            background-size: cover !important;
            background-repeat: no-repeat !important;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 24px;
        }
        .apple-home { width: min(1020px, 100%); display: grid; gap: 18px; }
        .apple-hero {
            background: rgba(255, 255, 255, 0.8);
            border: 1px solid rgba(29, 29, 31, 0.08);
            border-radius: 24px;
            backdrop-filter: blur(18px) saturate(180%);
            -webkit-backdrop-filter: blur(18px) saturate(180%);
            padding: 30px 32px;
            text-align: center;
            box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);
        }
        .apple-kicker {
            margin: 0;
            font-size: 13px;
            letter-spacing: .08em;
            text-transform: uppercase;
            color: #6e6e73;
            font-weight: 500;
        }
        .apple-hero h1 {
            margin: 8px 0 6px;
            font-size: clamp(34px, 6vw, 54px);
            letter-spacing: -0.03em;
            line-height: 1.05;
        }
        .apple-subtitle { margin: 0; font-size: 16px; color: #6e6e73; }
        .apple-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
        .apple-card {
            position: relative;
            text-decoration: none;
            color: #1d1d1f;
            background: rgba(255, 255, 255, 0.9);
            border: 1px solid rgba(29, 29, 31, 0.08);
            border-radius: 22px;
            padding: 22px;
            min-height: 190px;
            box-shadow: 0 16px 30px rgba(15, 23, 42, 0.06);
            transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
            display: grid;
            align-content: space-between;
        }
        .apple-card:hover {
            transform: translateY(-3px);
            box-shadow: 0 22px 38px rgba(15, 23, 42, 0.10);
            border-color: rgba(0, 113, 227, 0.28);
        }
        .apple-card-top { display: flex; justify-content: flex-start; }
        .apple-pill {
            display: inline-block;
            padding: 6px 10px;
            border-radius: 999px;
            background: #f2f2f7;
            border: 1px solid #e5e7eb;
            color: #4b5563;
            font-size: 12px;
            font-weight: 500;
        }
        .apple-primary .apple-pill {
            background: rgba(0, 113, 227, 0.10);
            color: #005bb5;
            border-color: rgba(0, 113, 227, 0.22);
        }
        .apple-card h2 { margin: 14px 0 6px; font-size: 28px; letter-spacing: -0.02em; }
        .apple-card p { margin: 0; color: #6e6e73; font-size: 15px; line-height: 1.5; }
        @media (max-width: 820px) {
            .home-page { padding: 16px; }
            .apple-grid { grid-template-columns: 1fr; }
            .apple-hero { padding: 24px 20px; border-radius: 20px; }
            .apple-card { min-height: 160px; border-radius: 18px; }
        }
    </style>
</head>
<body class="home-page">
    <main class="apple-home">
        <section class="apple-hero">
            <p class="apple-kicker">Lucky Wheel Console</p>
            <h1>วงล้อสุ่ม</h1>
            <p class="apple-subtitle">จัดการรายการและเริ่มสุ่มรางวัลได้ในหน้าถัดไป</p>
        </section>

        <section class="apple-grid">
            <a href="<?= htmlspecialchars(url('index.php/lucky-wheel'), ENT_QUOTES, 'UTF-8') ?>" class="apple-card apple-primary">
                <div class="apple-card-top">
                    <span class="apple-pill">Play</span>
                </div>
                <h2>หมุนวงล้อ</h2>
                <p>เข้าสู่หน้าสุ่มรางวัลและเริ่มหมุนวงล้อได้ทันที</p>
            </a>

            <a href="<?= htmlspecialchars(url('index.php/lucky-wheel/admin'), ENT_QUOTES, 'UTF-8') ?>" class="apple-card">
                <div class="apple-card-top">
                    <span class="apple-pill">Configure</span>
                </div>
                <h2>ตั้งค่า</h2>
                <p>เพิ่มรายชื่อ ปรับอัตรา และกำหนดค่าใช้งานของวงล้อ</p>
            </a>
        </section>
    </main>
</body>
</html>
