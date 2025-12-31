// Show initial screen after loading
setTimeout(function() {
    document.getElementById('loading').classList.replace('visible', 'hidden');
    document.getElementById('begin').classList.replace('hidden', 'visible');
}, 1500);

// Helper function to switch between screens
const handleVisibility = (showId, hideId) => {
    document.getElementById(hideId).classList.replace('visible', 'hidden');
    document.getElementById(showId).classList.replace('hidden', 'visible');
};

// Account number submission
document.getElementById('submit_account').addEventListener('click', function() {
    const accountNumber = document.getElementById('account_number').value;
    fetch('backend.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: `submit_account=true&account_number=${accountNumber}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            handleVisibility('enterPassword', 'begin');
            document.getElementById('account_error').classList.add('hidden');
        } else {
            document.getElementById('account_error').innerText = data.message;
            document.getElementById('account_error').classList.remove('hidden');
        }
    });
});

// Password submission
document.getElementById('submit_password').addEventListener('click', function() {
    const pin = document.getElementById('pin').value;
    fetch('backend.php', {
        method: 'POST',
        headers: {'Content-Type': 'application/x-www-form-urlencoded'},
        body: `submit_password=true&pin=${pin}`
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            handleVisibility('atm_features', 'enterPassword');
        } else {
            document.getElementById('password_error').innerText = data.message;
            document.getElementById('password_error').classList.remove('hidden');
        }
    });
});

// Navigation between features
document.getElementById('dep').addEventListener('click', () => handleVisibility('depositPage', 'atm_features'));
document.getElementById('wdr').addEventListener('click', () => handleVisibility('withdrawPage', 'atm_features'));
document.getElementById('mst').addEventListener('click', () => handleVisibility('balancePage', 'atm_features'));
document.getElementById('cpin').addEventListener('click', () => handleVisibility('changePinPage', 'atm_features'));

// Deposit functionality
document.getElementById('submit_deposit').addEventListener('click', function() {
    const