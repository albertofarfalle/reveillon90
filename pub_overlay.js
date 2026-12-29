(function() {
    if (typeof db === 'undefined') return;

    const overlay = document.createElement('div');
    overlay.id = 'pubOverlay';
    overlay.style.cssText = 'display:none; position:fixed; inset:0; background:#000; z-index:9999; align-items:center; justify-content:center;';

    const img = document.createElement('img');
    img.style.cssText = 'max-width:100vw; max-height:100vh; width:auto; height:auto; object-fit:contain;';

    const audio = document.createElement('audio');
    audio.preload = 'auto';

    overlay.appendChild(img);
    overlay.appendChild(audio);
    document.body.appendChild(overlay);

    let lastTrigger = null;

    db.ref('pub').on('value', snap => {
        const data = snap.val();
        if (!data || !data.active) {
            audio.pause();
            audio.currentTime = 0;
            overlay.style.display = 'none';
            lastTrigger = null;
            return;
        }

        const key = data.active + '_' + (data.ts || '');
        if (key === lastTrigger) return;
        lastTrigger = key;

        img.src = `images/pub${data.active}.png`;
        overlay.style.display = 'flex';

        audio.pause();
        audio.src = `audio/pub${data.active}.mp3`;
        audio.currentTime = 0;
        audio.play().catch(() => {});
    });
})();
