export default function normalizeMediaUrl(url) {
    if (!url || typeof url !== "string") {
        return "";
    }

    const normalizedUrl = url.trim().replace(/^"+|"+$/g, "");

    if (!normalizedUrl) {
        return "";
    }

    if (
        normalizedUrl.startsWith("http://") ||
        normalizedUrl.startsWith("https://") ||
        normalizedUrl.startsWith("blob:") ||
        normalizedUrl.startsWith("data:")
    ) {
        return normalizedUrl;
    }

    if (normalizedUrl.startsWith("/")) {
        return normalizedUrl;
    }

    return `/${normalizedUrl.replace(/^\.?\//, "")}`;
}
