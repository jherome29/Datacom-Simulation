// Mock Database
const users = [
    { id: 1, name: 'Alice Smith', role: 'employee' },
    { id: 2, name: 'Bob Johnson', role: 'employee' },
    { id: 3, name: 'Charlie Davis', role: 'admin' },
    { id: 4, name: 'Diana Prince', role: 'employee' }
];

let kudosDB = [
    { id: 1, sender_id: 1, receiver_id: 2, message: 'Thanks for helping me debug that tricky issue yesterday!', created_at: new Date(Date.now() - 86400000).toISOString(), is_visible: true },
    { id: 2, sender_id: 2, receiver_id: 4, message: 'Great job on the presentation! The client loved it.', created_at: new Date(Date.now() - 3600000).toISOString(), is_visible: true }
];

// App State
let currentUser = users[0];

// DOM Elements
const currentUserAvatar = document.getElementById('currentUserAvatar');
const currentUserName = document.getElementById('currentUserName');
const currentUserRole = document.getElementById('currentUserRole');
const roleSelect = document.getElementById('roleSelect');
const receiverSelect = document.getElementById('receiverSelect');
const kudosForm = document.getElementById('kudosForm');
const kudosFeed = document.getElementById('kudosFeed');

// Initialize App
function init() {
    populateUserSelects();
    updateProfileDisplay();
    renderFeed();
}

// Populate dropdowns
function populateUserSelects() {
    roleSelect.innerHTML = '';
    users.forEach(user => {
        const option = document.createElement('option');
        option.value = user.id;
        option.textContent = `${user.name} (${user.role})`;
        roleSelect.appendChild(option);
    });

    updateReceiverSelect();
}

// Update receiver select (excluding current user)
function updateReceiverSelect() {
    receiverSelect.innerHTML = '<option value="" disabled selected>Select a colleague...</option>';
    users.forEach(user => {
        if (user.id !== currentUser.id) {
            const option = document.createElement('option');
            option.value = user.id;
            option.textContent = user.name;
            receiverSelect.appendChild(option);
        }
    });
}

// Update profile sidebar
function updateProfileDisplay() {
    currentUserName.textContent = currentUser.name;
    currentUserRole.textContent = currentUser.role;
    currentUserAvatar.textContent = currentUser.name.charAt(0);
}

// Render the Kudos Feed
function renderFeed() {
    kudosFeed.innerHTML = '';
    
    // Sort descending by date
    const sortedKudos = [...kudosDB].sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    let visibleCount = 0;

    sortedKudos.forEach(kudo => {
        // Hide if not visible and user is not admin
        if (!kudo.is_visible && currentUser.role !== 'admin') return;

        visibleCount++;

        const sender = users.find(u => u.id === kudo.sender_id);
        const receiver = users.find(u => u.id === kudo.receiver_id);
        const dateStr = new Date(kudo.created_at).toLocaleString();

        const card = document.createElement('div');
        card.className = `kudos-card ${!kudo.is_visible ? 'card-hidden' : ''}`;

        let adminActions = '';
        if (currentUser.role === 'admin') {
            const toggleText = kudo.is_visible ? 'Hide' : 'Unhide';
            adminActions = `
                <div class="card-actions">
                    <button class="btn-hide" onclick="toggleVisibility(${kudo.id})">${toggleText}</button>
                    <button class="btn-delete" onclick="deleteKudos(${kudo.id})">Delete</button>
                </div>
            `;
        }

        const hiddenBadge = !kudo.is_visible ? `<div class="hidden-badge">HIDDEN</div>` : '';

        card.innerHTML = `
            ${hiddenBadge}
            <div class="card-header">
                <div class="card-users">
                    <span class="sender">${sender.name}</span>
                    <span class="arrow">→</span>
                    <span class="receiver">${receiver.name}</span>
                </div>
                <div class="card-date">${dateStr}</div>
            </div>
            <div class="card-message">
                "${kudo.message}"
            </div>
            ${adminActions}
        `;
        
        kudosFeed.appendChild(card);
    });

    if (visibleCount === 0) {
        kudosFeed.innerHTML = '<p style="color: var(--text-muted)">No kudos to display yet. Be the first to send one!</p>';
    }
}

// Handle Form Submission
kudosForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const receiverId = parseInt(receiverSelect.value);
    const message = document.getElementById('kudosMessage').value.trim();

    if (!receiverId || !message) return;

    const newKudos = {
        id: kudosDB.length > 0 ? Math.max(...kudosDB.map(k => k.id)) + 1 : 1,
        sender_id: currentUser.id,
        receiver_id: receiverId,
        message: message,
        created_at: new Date().toISOString(),
        is_visible: true
    };

    kudosDB.push(newKudos);
    
    // Reset form
    document.getElementById('kudosMessage').value = '';
    receiverSelect.value = '';
    
    renderFeed();
});

// Admin Actions
window.toggleVisibility = (id) => {
    const kudo = kudosDB.find(k => k.id === id);
    if (kudo) {
        kudo.is_visible = !kudo.is_visible;
        renderFeed();
    }
};

window.deleteKudos = (id) => {
    if(confirm('Are you sure you want to delete this kudos?')) {
        kudosDB = kudosDB.filter(k => k.id !== id);
        renderFeed();
    }
};

// Switch User
roleSelect.addEventListener('change', (e) => {
    const userId = parseInt(e.target.value);
    currentUser = users.find(u => u.id === userId);
    updateProfileDisplay();
    updateReceiverSelect();
    renderFeed();
});

// Run Init
init();
