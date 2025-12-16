console.log('Tracking script loaded.');

function trackEvent(eventName) {
    console.log(`[TRACKING] Event sent: ${eventName} at ${new Date().toISOString()}`);
    // In a real app, this would send an HTTP request to an analytics server
}

document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('trackBtn');
    if (btn) {
        btn.addEventListener('click', () => {
            trackEvent('button_click');
            const status = document.getElementById('status');
            status.style.display = 'block';
            setTimeout(() => {
                status.style.display = 'none';
            }, 2000);
        });
    }
    trackEvent('page_view');
});

// Export for node testing if needed in future, though we use checking of file existence mostly
if (typeof module !== 'undefined') {
    module.exports = { trackEvent };
}
