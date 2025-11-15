const API_BASE = 'http://localhost:3000/api';

let currentPage = 1;
let currentFilters = {
    q: '',
    account: '',
    folder: '',
    category: '',
};

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadAccounts();
    loadFolders();
    loadEmails();
    setupEventListeners();
});

function setupEventListeners() {
    document.getElementById('refreshBtn').addEventListener('click', () => {
        loadEmails();
    });

    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            applyFilters();
        }
    });

    document.getElementById('applyFiltersBtn').addEventListener('click', applyFilters);
    document.getElementById('clearFiltersBtn').addEventListener('click', clearFilters);

    document.querySelector('.close').addEventListener('click', () => {
        document.getElementById('emailModal').style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        const modal = document.getElementById('emailModal');
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

async function loadAccounts() {
    try {
        const response = await fetch(`${API_BASE}/emails/accounts/list`);
        const data = await response.json();
        const select = document.getElementById('accountFilter');
        
        data.accounts.forEach(account => {
            const option = document.createElement('option');
            option.value = account;
            option.textContent = account;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading accounts:', error);
    }
}

async function loadFolders() {
    try {
        const account = document.getElementById('accountFilter').value;
        const url = account 
            ? `${API_BASE}/emails/folders/list?account=${encodeURIComponent(account)}`
            : `${API_BASE}/emails/folders/list`;
        
        const response = await fetch(url);
        const data = await response.json();
        const select = document.getElementById('folderFilter');
        
        // Clear existing options except "All Folders"
        select.innerHTML = '<option value="">All Folders</option>';
        
        data.folders.forEach(folder => {
            const option = document.createElement('option');
            option.value = folder;
            option.textContent = folder;
            select.appendChild(option);
        });
    } catch (error) {
        console.error('Error loading folders:', error);
    }
}

document.getElementById('accountFilter').addEventListener('change', loadFolders);

function applyFilters() {
    currentFilters = {
        q: document.getElementById('searchInput').value,
        account: document.getElementById('accountFilter').value,
        folder: document.getElementById('folderFilter').value,
        category: document.getElementById('categoryFilter').value,
    };
    currentPage = 1;
    loadEmails();
}

function clearFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('accountFilter').value = '';
    document.getElementById('folderFilter').value = '';
    document.getElementById('categoryFilter').value = '';
    currentFilters = {
        q: '',
        account: '',
        folder: '',
        category: '',
    };
    currentPage = 1;
    loadEmails();
}

async function loadEmails() {
    const loadingIndicator = document.getElementById('loadingIndicator');
    const emailList = document.getElementById('emailList');
    
    loadingIndicator.style.display = 'block';
    emailList.innerHTML = '';

    try {
        const params = new URLSearchParams({
            page: currentPage.toString(),
            size: '20',
            ...Object.fromEntries(
                Object.entries(currentFilters).filter(([_, v]) => v !== '')
            ),
        });

        const response = await fetch(`${API_BASE}/emails/search?${params}`);
        const data = await response.json();

        loadingIndicator.style.display = 'none';

        if (data.emails.length === 0) {
            emailList.innerHTML = '<p style="text-align: center; color: #666; padding: 2rem;">No emails found.</p>';
            return;
        }

        data.emails.forEach(email => {
            const emailItem = createEmailItem(email);
            emailList.appendChild(emailItem);
        });

        updatePagination(data.total, data.totalPages, data.page);
        updatePaginationInfo(data.total, data.page, data.size);
    } catch (error) {
        loadingIndicator.style.display = 'none';
        emailList.innerHTML = '<p style="text-align: center; color: #d32f2f; padding: 2rem;">Error loading emails. Please try again.</p>';
        console.error('Error loading emails:', error);
    }
}

function createEmailItem(email) {
    const div = document.createElement('div');
    div.className = 'email-item';
    div.addEventListener('click', () => showEmailDetail(email.id));

    const date = new Date(email.date).toLocaleString();
    const bodyPreview = (email.textBody || email.body || '').substring(0, 150);

    div.innerHTML = `
        <div class="email-item-header">
            <div>
                <div class="email-item-subject">${escapeHtml(email.subject)}</div>
                <div class="email-item-from">From: ${escapeHtml(email.from)}</div>
            </div>
            <div class="email-item-date">${date}</div>
        </div>
        <div class="email-item-body">${escapeHtml(bodyPreview)}</div>
        ${email.category ? `<span class="category-badge category-${escapeHtml(email.category)}">${escapeHtml(email.category)}</span>` : ''}
    `;

    return div;
}

async function showEmailDetail(emailId) {
    const modal = document.getElementById('emailModal');
    const emailDetail = document.getElementById('emailDetail');
    
    modal.style.display = 'block';
    emailDetail.innerHTML = '<p>Loading...</p>';

    try {
        const response = await fetch(`${API_BASE}/emails/${emailId}`);
        const email = await response.json();

        const date = new Date(email.date).toLocaleString();
        const body = email.htmlBody || email.textBody || email.body || '';

        emailDetail.innerHTML = `
            <div class="email-detail">
                <div class="email-detail-header">
                    <div class="email-detail-subject">${escapeHtml(email.subject)}</div>
                    <div class="email-detail-meta">
                        <div><strong>From:</strong> ${escapeHtml(email.from)}</div>
                        <div><strong>Date:</strong> ${date}</div>
                        <div><strong>Account:</strong> ${escapeHtml(email.account)}</div>
                        <div><strong>Folder:</strong> ${escapeHtml(email.folder)}</div>
                        ${email.category ? `<div><strong>Category:</strong> <span class="category-badge category-${escapeHtml(email.category)}">${escapeHtml(email.category)}</span></div>` : ''}
                    </div>
                </div>
                <div class="email-detail-body">${email.htmlBody ? email.htmlBody : escapeHtml(body)}</div>
                <div class="suggest-reply-section">
                    <h3>💡 AI Suggested Reply</h3>
                    <div id="suggestedReply">Loading suggestion...</div>
                </div>
            </div>
        `;

        // Load suggested reply
        loadSuggestedReply(emailId);
    } catch (error) {
        emailDetail.innerHTML = '<p style="color: #d32f2f;">Error loading email details.</p>';
        console.error('Error loading email detail:', error);
    }
}

async function loadSuggestedReply(emailId) {
    try {
        const response = await fetch(`${API_BASE}/emails/${emailId}/suggest-reply`, {
            method: 'POST',
        });
        const data = await response.json();

        const replyDiv = document.getElementById('suggestedReply');
        replyDiv.innerHTML = `
            <div class="suggest-reply-text">${escapeHtml(data.suggestedText)}</div>
            <div class="suggest-reply-actions">
                <button class="btn btn-primary btn-small" onclick="copyToClipboard('${escapeHtml(data.suggestedText).replace(/'/g, "\\'")}')">Copy Reply</button>
            </div>
        `;
    } catch (error) {
        const replyDiv = document.getElementById('suggestedReply');
        replyDiv.innerHTML = '<p style="color: #d32f2f;">Unable to generate suggested reply. Please ensure product agenda is configured.</p>';
        console.error('Error loading suggested reply:', error);
    }
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert('Reply copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
    });
}

function updatePagination(total, totalPages, currentPage) {
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    pagination.innerHTML = `
        <button ${currentPage === 1 ? 'disabled' : ''} onclick="changePage(${currentPage - 1})">Previous</button>
        <span class="page-info">Page ${currentPage} of ${totalPages}</span>
        <button ${currentPage === totalPages ? 'disabled' : ''} onclick="changePage(${currentPage + 1})">Next</button>
    `;
}

function updatePaginationInfo(total, page, size) {
    const info = document.getElementById('paginationInfo');
    const start = (page - 1) * size + 1;
    const end = Math.min(page * size, total);
    info.textContent = `Showing ${start}-${end} of ${total} emails`;
}

function changePage(page) {
    currentPage = page;
    loadEmails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Make changePage available globally
window.changePage = changePage;
window.copyToClipboard = copyToClipboard;


