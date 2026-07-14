/**
 * Extract YouTube Video ID from various URL formats
 */
export const getYouTubeId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/);
    return match ? match[1] : null;
};

/**
 * Extract Vimeo Video ID from various URL formats
 */
export const getVimeoId = (url) => {
    if (!url) return null;
    const match = url.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
    return match ? match[1] : null;
};

/**
 * Generate Video Embed URL with proper parameters and origin
 */
export const getVideoEmbedUrl = (url, options = {}) => {
    if (!url) return null;

    const {
        autoplay = false,
        muted = true,
        loop = false,
        controls = true,
        background = false
    } = options;

    const origin = typeof window !== 'undefined' ? window.location.origin : '';

    // YouTube
    const youtubeId = getYouTubeId(url);
    if (youtubeId) {
        const origin = typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';

        let params = '';
        if (autoplay || background) {
            params = `?autoplay=1&mute=1&playsinline=1`;
            if (origin) params += `&origin=${origin}`;
        } else {
            if (origin) params = `?origin=${origin}`;
        }

        const embedUrl = `https://www.youtube.com/embed/${youtubeId}${params}`;
        return embedUrl;
    }


    // Vimeo
    const vimeoId = getVimeoId(url);
    if (vimeoId) {
        const params = new URLSearchParams({
            autoplay: autoplay || background ? "1" : "0",
            muted: muted || background ? "1" : "0",
            loop: loop || background ? "1" : "0",
            background: background ? "1" : "0",
            controls: controls && !background ? "1" : "0",
            byline: "0",
            portrait: "0",
            title: "0"
        });

        const embedUrl = `https://player.vimeo.com/video/${vimeoId}?${params.toString()}`;
        console.log("Generated Vimeo Embed URL:", embedUrl);
        return embedUrl;
    }

    return null;
};
