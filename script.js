// Ramazon 2026 taqvimi - rasmiy vaqtlar
const taqvim = [
    [1, 19, "Пайшанба", "06:02", "18:17"],
    [2, 20, "Жума", "06:01", "18:18"],
    [3, 21, "Шанба", "05:59", "18:19"],
    [4, 22, "Якшанба", "05:58", "18:20"],
    [5, 23, "Душанба", "05:57", "18:21"],
    [6, 24, "Сешанба", "05:56", "18:22"],
    [7, 25, "Чоршанба", "05:54", "18:23"],
    [8, 26, "Пайшанба", "05:53", "18:25"],
    [9, 27, "Жума", "05:51", "18:26"],
    [10, 28, "Шанба", "05:50", "18:27"],
    [11, 1, "Якшанба", "05:49", "18:28"],
    [12, 2, "Душанба", "05:47", "18:29"],
    [13, 3, "Сешанба", "05:46", "18:30"],
    [14, 4, "Чоршанба", "05:44", "18:31"],
    [15, 5, "Пайшанба", "05:43", "18:32"],
    [16, 6, "Жума", "05:41", "18:33"],
    [17, 7, "Шанба", "05:40", "18:34"],
    [18, 8, "Якшанба", "05:38", "18:35"],
    [19, 9, "Душанба", "05:37", "18:36"],
    [20, 10, "Сешанба", "05:35", "18:37"],
    [21, 11, "Чоршанба", "05:33", "18:38"],
    [22, 12, "Пайшанба", "05:32", "18:40"],
    [23, 13, "Жума", "05:30", "18:41"],
    [24, 14, "Шанба", "05:29", "18:42"],
    [25, 15, "Якшанба", "05:27", "18:43"],
    [26, 16, "Душанба", "05:25", "18:44"],
    [27, 17, "Сешанба", "05:24", "18:45"],
    [28, 18, "Чоршанба", "05:22", "18:46"],
    [29, 19, "Пайшанба", "05:20", "18:47"],
    [30, 20, "Жума", "05:18", "18:48"]
];

// Ramazon boshlanish sanasi: 2026-02-19
const ramazonStart = new Date(2026, 1, 19); // 19-fevral 2026

// Jadval yaratish
function createTable() {
    const tbody = document.getElementById('taqvimBody');
    const today = new Date();
    
    taqvim.forEach(kun => {
        const tr = document.createElement('tr');
        
        // Bugungi kun
        const kunDate = new Date(2026, kun[1] <= 28 ? 1 : 2, kun[1]);
        const isBugun = 
            today.getDate() === kunDate.getDate() &&
            today.getMonth() === kunDate.getMonth() &&
            today.getFullYear() === kunDate.getFullYear();
        
        if (isBugun) tr.classList.add('bugun-row');
        if (kun[2] === "Жума") tr.classList.add('juma');
        
        // Oyni aniqlash
        const oy = kun[1] <= 28 ? 'Март' : 'Март';
        
        tr.innerHTML = `
            <td>${kun[0]}</td>
            <td>${kun[1]}</td>
            <td>${kun[2]}</td>
            <td>${kun[3]}</td>
            <td>${kun[4]}</td>
        `;
        
        tbody.appendChild(tr);
    });
}

// Bugungi ma'lumot
function updateBugunInfo() {
    const today = new Date();
    const bugunInfo = document.getElementById('bugunInfo');
    
    // Ramazon kunini topish
    const ramazonKun = taqvim.find(kun => {
        const kunDate = new Date(2026, kun[1] <= 28 ? 1 : 2, kun[1]);
        return today.getDate() === kunDate.getDate() &&
               today.getMonth() === kunDate.getMonth() &&
               today.getFullYear() === kunDate.getFullYear();
    });
    
    if (ramazonKun) {
        bugunInfo.innerHTML = `
            <div style="font-size: 22px; margin-bottom: 10px;">
                📅 ${ramazonKun[0]}-кун (${ramazonKun[2]})
            </div>
            <div>🌙 Саҳарлик: ${ramazonKun[3]}</div>
            <div>🌆 Ифторлик: ${ramazonKun[4]}</div>
        `;
        
        // Countdown
        updateCountdown(ramazonKun);
    } else if (today < ramazonStart) {
        const daysLeft = Math.ceil((ramazonStart - today) / (1000 * 60 * 60 * 24));
        bugunInfo.innerHTML = `
            <div style="font-size: 20px;">
                ⏳ Рамазонга ${daysLeft} кун қолди
            </div>
        `;
    } else {
        bugunInfo.innerHTML = `
            <div style="font-size: 18px;">
                🌙 Рамазон муборак!
            </div>
        `;
    }
}

// Vaqt hisobi
function updateCountdown(ramazonKun) {
    const countdownDiv = document.getElementById('countdown');
    
    setInterval(() => {
        const now = new Date();
        const [saharH, saharM] = ramazonKun[3].split(':').map(Number);
        const [iftorH, iftorM] = ramazonKun[4].split(':').map(Number);
        
        const sahar = new Date(now);
        sahar.setHours(saharH, saharM, 0);
        
        const iftor = new Date(now);
        iftor.setHours(iftorH, iftorM, 0);
        
        let diff, text;
        
        if (now < sahar) {
            diff = sahar - now;
            text = "⏰ Саҳарликка қолди: ";
        } else if (now < iftor) {
            diff = iftor - now;
            text = "⏰ Ифторликка қолди: ";
        } else {
            countdownDiv.innerHTML = "✅ Бугунги рўза тамом!";
            return;
        }
        
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        countdownDiv.innerHTML = `${text}<br>${hours}:${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;
    }, 1000);
}

// PWA - telefonga o'rnatish
let deferredPrompt;
const installBtn = document.getElementById('installBtn');

window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.style.display = 'block';
});

installBtn.addEventListener('click', async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        deferredPrompt = null;
        installBtn.style.display = 'none';
    }
});

// Notification ruxsati
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Yuklash
createTable();
updateBugunInfo();