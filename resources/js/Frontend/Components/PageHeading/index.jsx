import React from "react";
import Div from "../Div";
import { Link } from "@inertiajs/react";
import { useSelector } from "react-redux";
import { getVideoEmbedUrl } from "@/utils/videoUtils";

export default function PageHeading({ data, bgSrc, bgVideo }) {
    const general = useSelector((state) => state.customize.general);

    // Process video URL
    const videoData = bgVideo ? getVideoEmbedUrl(bgVideo, { background: true }) : null;

    console.log("PageHeading Props:", { bgSrc, bgVideo, videoData });

    return general.is_page_breadcrumbs === "1" ? (
        <Div
            className="cs-page_heading cs-style1 cs-center text-center cs-bg"
            style={{
                backgroundImage: !videoData ? `url(${bgSrc})` : "none",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Video background if provided */}
            {videoData && (
                <>
                    <iframe
                        src={videoData}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
                        title="Breadcrumb Background Video"
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            width: "100vw",
                            height: "56.25vw",
                            minHeight: "100vh",
                            minWidth: "177.78vh",
                            transform: "translate(-50%, -50%)",
                            border: "none",
                            pointerEvents: "none",
                            zIndex: 0,
                        }}
                    />
                    {/* Dark overlay for better text visibility */}
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background:
                                bgVideo.includes("youtube") || bgVideo.includes("youtu.be")
                                    ? "rgba(0, 0, 0, 0.5)"
                                    : "rgba(0, 0, 0, 0.4)",
                            zIndex: 0,
                        }}
                    />
                </>
            )}

            <Div
                className="container"
                style={{ position: "relative", zIndex: 1 }}
            >
                <Div className="cs-page_heading_in">
                    <h1 className="cs-page_title cs-font_50 cs-white_color">
                        {data.title}
                    </h1>
                    <ol className="breadcrumb text-uppercase">
                        {data.breadcrumb.map((item, index) => (
                            <li className="breadcrumb-item" key={index}>
                                {item.url ? (
                                    <Link href={item.url}>{item.label}</Link>
                                ) : (
                                    <span className="search current-item">
                                        {item.label}
                                    </span>
                                )}
                            </li>
                        ))}
                    </ol>
                </Div>
            </Div>
        </Div>
    ) : null;
}
