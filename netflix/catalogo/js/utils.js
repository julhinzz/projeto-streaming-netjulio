export function getYouTubeId(url) {
    if (!url) return "7RUA0IOfar8";
    try {
        const u = new URL(url);
        // prefer v= parameter
        if (u.searchParams.has('v')) return u.searchParams.get('v');
        // youtu.be short links: pathname is /<id>
        if (u.hostname.includes('youtu.be')) return u.pathname.replace(/^\/+/, '').split('?')[0].split('#')[0];
        // embed paths or other formats: take last pathname segment
        const parts = u.pathname.split('/').filter(Boolean);
        const last = parts.pop();
        return (last || '').split('?')[0].split('#')[0];
    } catch (e) {
        // fallback parsing if URL() fails
        if (url.includes('v=')) return url.split('v=')[1].split('&')[0];
        return url.split('/').pop().split('?')[0].split('#')[0];
    }
}

export function getRandomMatchScore() {
    return Math.floor(Math.random() * 20 + 80);
}

export function getRandomDuration(hasProgress) {
    return hasProgress ? '10 temporadas' : '2h ' + Math.floor(Math.random() * 59) + 'm';
}

export function getRandomAgeBadge() {
    return Math.random() > 0.5 ? { text: 'A16', class: 'red-accent' } : { text: '16', class: '' };
}
