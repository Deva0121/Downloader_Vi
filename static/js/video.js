document.addEventListener('DOMContentLoaded', () => {
    // Generate Stars
    const starsContainer = document.getElementById('starsContainer');
    const starCount = 150;

    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.className = 'star';

        const size = Math.random() * 3 + 'px';
        star.style.width = size;
        star.style.height = size;

        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';

        const duration = Math.random() * 10 + 5 + 's';
        star.style.animationDuration = duration;
        star.style.animationDelay = Math.random() * 5 + 's';

        starsContainer.appendChild(star);
    }

    // Download Functionality
    const downloadBtn = document.getElementById('downloadBtn');
    const urlInput = document.getElementById('videoUrl');
    const cookiesText = document.getElementById('cookiesText');
    const statusMsg = document.getElementById('statusMessage');
    const advancedToggle = document.getElementById('advancedToggle');
    const advancedOptions = document.getElementById('advancedOptions');
    const btnText = downloadBtn.querySelector('.btn-text');
    const btnLoader = document.getElementById('btnLoader');

    // Toggle Advanced Options
    advancedToggle.addEventListener('click', () => {
        advancedToggle.classList.toggle('active');
        advancedOptions.classList.toggle('show');
    });

    downloadBtn.addEventListener('click', async () => {
        const url = urlInput.value.trim();
        const cookies = cookiesText.value.trim();
        if (!url) {
            showMessage('Please enter a valid video URL.', 'error');
            return;
        }

        setLoading(true);
        showMessage('Processing video... this may take a moment.', '');

        try {
            const response = await fetch('/api/download-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url, cookies })
            });

            const result = await response.json();

            if (result.success) {
                if (result.is_drm) {
                    showMessage('Download successful, but the video seems to be ENCRYPTED (DRM). It might not play in standard players.', 'warning');
                } else {
                    showMessage('Download successful! Fetching file...', 'success');
                }
                setTimeout(() => {
                    window.location.href = `/download-finished/${result.filename}`;
                }, 2000);
            } else {
                showMessage(result.error || 'Failed to download video.', 'error');
            }
        } catch (error) {
            showMessage('An unexpected error occurred.', 'error');
            console.error(error);
        } finally {
            setLoading(false);
        }
    });

    function showMessage(msg, type) {
        statusMsg.textContent = msg;
        statusMsg.className = 'status-msg ' + type;
    }

    function setLoading(isLoading) {
        if (isLoading) {
            downloadBtn.disabled = true;
            btnText.style.display = 'none';
            btnLoader.style.display = 'block';
        } else {
            downloadBtn.disabled = false;
            btnText.style.display = 'block';
            btnLoader.style.display = 'none';
        }
    }
});
