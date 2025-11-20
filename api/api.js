const _0x4a2b = [
    'aHR0cHM6Ly9yZWFsc2hpLnB5dGhvbmFueXdoZXJlLmNvbS9hcGkvY2hlY2s=',
    'querySelector',
    'getElementById',
    'value',
    'trim',
    'style',
    'display',
    'none',
    'block',
    'textContent',
    'disabled',
    'json',
    'className',
    'innerHTML'
];

function _0xdecode(str) {
    return atob(str);
}

const API_URL = _0xdecode(_0x4a2b[0]);

async function checkApp() {
    const appId = document[_0x4a2b[2]]('appId')[_0x4a2b[3]][_0x4a2b[4]]();
    const errorDiv = document[_0x4a2b[2]]('error');
    const resultDiv = document[_0x4a2b[2]]('result');
    
    errorDiv[_0x4a2b[5]][_0x4a2b[6]] = _0x4a2b[7];
    resultDiv[_0x4a2b[5]][_0x4a2b[6]] = _0x4a2b[7];
    
    if (!appId) {
        showError('Please enter an App ID');
        return;
    }

    const button = document[_0x4a2b[1]]('button');
    button[_0x4a2b[9]] = 'Checking...';
    button[_0x4a2b[10]] = true;

    try {
        const response = await fetch(`${API_URL}/${appId}`);
        
        if (!response.ok) {
            throw new Error('App not found');
        }

        const data = await response[_0x4a2b[11]]();
        showResult(data, appId);
    } catch (err) {
        showError('Could not fetch app info. Check the App ID and try again.');
    } finally {
        button[_0x4a2b[9]] = 'Check';
        button[_0x4a2b[10]] = false;
    }
}

function showError(message) {
    const errorDiv = document[_0x4a2b[2]]('error');
    errorDiv[_0x4a2b[12]] = 'error';
    errorDiv[_0x4a2b[9]] = message;
    errorDiv[_0x4a2b[5]][_0x4a2b[6]] = _0x4a2b[8];
}

function showResult(data, appId) {
    const timeAgo = getTimeAgo(data.lastUpdated);
    const formattedDate = new Date(data.lastUpdated).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const resultDiv = document[_0x4a2b[2]]('result');
    resultDiv[_0x4a2b[12]] = 'result';
    resultDiv[_0x4a2b[13]] = `
        <div class="result-item">
            <div class="result-label">App Name</div>
            <div class="result-value">${data.name || 'Unknown App'}</div>
        </div>
        <div class="result-item">
            <div class="result-label">Last Updated</div>
            <div class="result-value">${timeAgo}</div>
            <div class="result-date">${formattedDate}</div>
        </div>
        <div class="result-item">
            <div class="result-label">Version Code</div>
            <div class="result-value">${data.versionCode || 'N/A'}</div>
        </div>
        <a href="https://www.meta.com/experiences/${data.name?.toLowerCase().replace(/\s+/g, '-') || 'app'}/${appId}/" target="_blank" class="store-link">
            View on Meta Store
        </a>
    `;
    resultDiv[_0x4a2b[5]][_0x4a2b[6]] = _0x4a2b[8];
}

function getTimeAgo(timestamp) {
    if (!timestamp) return 'Unknown';
    
    const now = new Date();
    const updated = new Date(timestamp);
    const diffMs = now - updated;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
}

document[_0x4a2b[2]]('appId').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') checkApp();
});
