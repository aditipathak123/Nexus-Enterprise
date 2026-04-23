// State Management
let currentType = 'Client';
let dataStore = []; // Array of objects to store all logs

const typeColors = {
    'Client': '#6366f1',
    'Worker': '#10b981',
    'Supplier': '#f59e0b'
};

// 1. Navigation Logic
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    // Refresh specific page data when visited
    if (pageId === 'analytics') updateAnalytics();
    if (pageId === 'workers') updateWorkerList();
}

// 2. Tab Selection
function setType(type, btn) {
    currentType = type;
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    
    // Update Button color to match type
    const addBtn = document.getElementById('addBtn');
    addBtn.style.backgroundColor = typeColors[type];
}

// 3. Save Data Logic
function saveData() {
    const name = document.getElementById('entityName').value;
    const sub = document.getElementById('subject').value;
    const log = document.getElementById('logEntry').value;

    if (!name || !log) return alert("Please fill Name and Description!");

    const entry = {
        id: Date.now(),
        type: currentType,
        name: name,
        subject: sub,
        text: log,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    dataStore.push(entry);
    updateGlobalUI();
    showPage('logs');

    // Reset Form
    document.getElementById('entityName').value = '';
    document.getElementById('subject').value = '';
    document.getElementById('logEntry').value = '';
}

// 4. Update UI Elements
function updateGlobalUI() {
    // Update Home Dashboard
    document.getElementById('stat-total').innerText = dataStore.length;
    document.getElementById('stat-clients').innerText = dataStore.filter(e => e.type === 'Client').length;

    // Update Logs Page
    const feed = document.getElementById('feed-container');
    feed.innerHTML = dataStore.map(item => `
        <div class="feed-item" data-name="${item.name.toLowerCase()}" style="border-left-color: ${typeColors[item.type]}">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <span class="badge" style="color:${typeColors[item.type]}; font-weight:800; font-size:0.7rem;">${item.type.toUpperCase()}</span>
                <small style="color:#64748b">${item.time}</small>
            </div>
            <h4 style="margin: 8px 0 2px 0;">${item.name}</h4>
            <div style="font-size:0.8rem; color:${typeColors[item.type]}; margin-bottom:5px;">${item.subject}</div>
            <p style="font-size:0.9rem; margin:0; opacity:0.8; line-height:1.4;">${item.text}</p>
        </div>
    `).reverse().join('');
}

function updateWorkerList() {
    const list = document.getElementById('worker-list');
    const workers = dataStore.filter(e => e.type === 'Worker');
    
    if (workers.length === 0) {
        list.innerHTML = "<p style='grid-column: 1/-1; text-align:center; opacity:0.5;'>No workers logged yet.</p>";
        return;
    }

    list.innerHTML = workers.map(w => `
        <div class="worker-card">
            <div style="font-size:1.5rem;">👤</div>
            <h4 style="margin:10px 0 0 0;">${w.name}</h4>
            <small style="color:#94a3b8;">${w.subject}</small>
        </div>
    `).join('');
}

function updateAnalytics() {
    const total = dataStore.length || 1;
    const cCount = dataStore.filter(e => e.type === 'Client').length;
    const sCount = dataStore.filter(e => e.type === 'Supplier').length;
    const wCount = dataStore.filter(e => e.type === 'Worker').length;

    document.getElementById('bar-clients').style.width = (cCount / total * 100) + "%";
    document.getElementById('bar-suppliers').style.width = (sCount / total * 100) + "%";
    document.getElementById('bar-workers').style.width = (wCount / total * 100) + "%";
}

// 5. Utilities
function filterLogs() {
    const q = document.getElementById('search').value.toLowerCase();
    document.querySelectorAll('.feed-item').forEach(item => {
        item.style.display = item.getAttribute('data-name').includes(q) ? 'block' : 'none';
    });
}

function clearAll() {
    if(confirm("Dangerous! This will delete all session data. Continue?")) {
        dataStore = [];
        updateGlobalUI();
        showPage('home');
    }
}

function exportData() {
    const dataStr = JSON.stringify(dataStore, null, 2);
    console.log("Exporting Data:", dataStr);
    alert("Data exported to console (F12). In real apps, this would download a JSON file.");
}
