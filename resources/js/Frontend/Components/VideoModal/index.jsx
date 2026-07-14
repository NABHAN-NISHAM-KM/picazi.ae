import React from "react";
import { useState } from "react";
import Div from "../Div";
import { getVideoEmbedUrl, getYouTubeId } from "@/utils/videoUtils";

export default function VideoModal({
    videoSrc,
    bgUrl,
    variant,
    autoplay = false,
    muted = true,
    loop = false,
}) {
    const [toggle, setToggle] = useState(false);
    const [iframeSrc, setIframeSrc] = useState("about:blank");

    // Convert video URL to embed URL


    const embedUrl = getVideoEmbedUrl(videoSrc, { autoplay, muted, loop });

    // Get thumbnail for non-autoplay mode
    const getThumbnail = () => {
        if (bgUrl) return bgUrl;
        if (
            videoSrc &&
            (videoSrc.includes("youtube.com") || videoSrc.includes("youtu.be"))
        ) {
            const videoId = getYouTubeId(videoSrc);
            return videoId
                ? `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                : null;
        }
        return null;
    };

    // Traditional modal handlers
    const handelClick = () => {
        if (embedUrl) {
            setIframeSrc(embedUrl);
            setToggle(true);
        }
    };

    const handelClose = () => {
        setIframeSrc("about:blank");
        setToggle(false);
    };

    // AUTOPLAY MODE - Direct iframe embedding
    if (autoplay && embedUrl) {
        return (
            <Div
                className={`cs-video_block ${variant ? variant : "cs-style1"}`}
            >
                <div
                    style={{
                        position: "relative",
                        width: "100%",
                        paddingBottom: "56.25%", // 16:9 aspect ratio
                        height: 0,
                        borderRadius: "8px",
                        overflow: "hidden",
                        backgroundColor: "#000",
                    }}
                >
                    <iframe
                        src={embedUrl}
                        width="100%"
                        height="100%"
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            border: "none",
                        }}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        title="Auto-playing video"
                    />
                </div>
            </Div>
        );
    }

    // TRADITIONAL THUMBNAIL MODE
    const thumbnail = getThumbnail();

    return (
        <>
            <Div
                className={`cs-video_block ${variant ? variant : "cs-style1"} cs-video_open cs-bg`}
                style={{
                    backgroundImage: thumbnail ? `url(${thumbnail})` : "none",
                    backgroundColor: thumbnail ? "transparent" : "#333",
                    minHeight: "400px",
                    position: "relative",
                    cursor: "pointer",
                }}
                onClick={handelClick}
            >
                <span className="cs-player_btn cs-accent_color">
                    <span />
                </span>
            </Div>

            {/* Traditional Modal Popup */}
            <Div
                className={toggle ? "cs-video_popup active" : "cs-video_popup"}
            >
                <Div className="cs-video_popup_overlay" onClick={handelClose} />
                <Div className="cs-video_popup_content">
                    <Div className="cs-video_popup_layer" />
                    <Div className="cs-video_popup_container">
                        <Div className="cs-video_popup_align">
                            <Div className="embed-responsive embed-responsive-16by9">
                                <iframe
                                    className="embed-responsive-item"
                                    src={iframeSrc}
                                    title="video modal"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    frameBorder="0"
                                />
                            </Div>
                        </Div>
                        <Div
                            className="cs-video_popup_close"
                            onClick={handelClose}
                        />
                    </Div>
                </Div>
            </Div>
        </>
    );
}
