document.addEventListener("DOMContentLoaded", function() {
    // إنشاء الزر
    const tgButton = document.createElement('a');
    tgButton.href = 'https://t.me/oobcnc';
    tgButton.target = '_blank';
    tgButton.className = 'telegram-float';
    tgButton.setAttribute('aria-label', 'Telegram');

    // أيقونة التلجرام + النص
    tgButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" fill="#ffffff">
            <path d="M248 8C111.1 8 0 119.1 0 256s111.1 248 248 248 248-111.1 248-248S384.9 8 248 8zm100.4 163.4l-37.6 177.9c-2.8 12.6-10.4 15.7-20.9 9.8l-57.6-42.5-27.8 26.7c-3.1 3-5.7 5.6-11.6 5.6l4.1-58.5 106.8-96.5c4.6-4.1-1-6.4-7.2-2.3L176 262.3l-56.6-17.7c-12.3-3.9-12.6-12.3 2.6-18.2l221.2-85.3c10.3-3.8 19.3 2.5 15.2 20.3z"/>
        </svg>
        <span>تابعنا على التليجرام</span>
    `;

    // إضافة التصميم (CSS)
    const style = document.createElement('style');
    style.innerHTML = `
        .telegram-float {
            position: fixed;
            bottom: 30px;
            right: 30px; /* يظهر على اليمين */
            padding: 10px 20px;
            background-color: #24A1DE;
            border-radius: 50px;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 15px rgba(36, 161, 222, 0.4);
            z-index: 99999;
            transition: all 0.3s ease;
            animation: floatAnim 2.5s infinite ease-in-out;
            text-decoration: none;
            font-family: 'Cairo', 'Tajawal', sans-serif;
        }
        .telegram-float svg {
            width: 24px;
            height: 24px;
        }
        .telegram-float span {
            color: #ffffff;
            font-weight: 700;
            font-size: 16px;
        }
        .telegram-float:hover {
            animation: none;
            transform: scale(1.05) translateY(-5px);
            background-color: #1c87c0;
            box-shadow: 0 6px 20px rgba(36, 161, 222, 0.6);
        }
        @keyframes floatAnim {
            0% { transform: translateY(0); }
            50% { transform: translateY(-12px); }
            100% { transform: translateY(0); }
        }
        @media (max-width: 600px) {
            .telegram-float {
                bottom: 20px;
                right: 20px;
                padding: 8px 15px;
            }
            .telegram-float span {
                font-size: 14px;
            }
            .telegram-float svg {
                width: 20px;
                height: 20px;
            }
        }
    `;

    // إضافة الزر والتصميم إلى الصفحة
    document.head.appendChild(style);
    document.body.appendChild(tgButton);
});
