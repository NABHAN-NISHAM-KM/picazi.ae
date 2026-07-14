import React, { useEffect, useState } from "react";
import FileUpload from "@/Admin/Components/Inputs/FileUpload";
import SpacingCustomize from "@/Admin/Components/PageCustomize/SpacingCustomize";
import { getVideoEmbedUrl, getYouTubeId } from "@/utils/videoUtils";

export default function VideoCustomize({ currentSection, spacingCallback, updateVideoSection, sectionData }) {
    const [tab, setTab] = useState('general');

    const [data, setData] = useState({
        layout: sectionData.layout || "1",
        title: sectionData.title || "",
        sub_title: sectionData.sub_title || "",
        thumbnail_image_url: sectionData.thumbnail_image_url || "",
        video_url: sectionData.video_url || "",
        action_text: sectionData.action_text || "",
        action_url: sectionData.action_url || "",
        autoplay: sectionData.autoplay !== undefined ? sectionData.autoplay : true,
        muted: sectionData.muted !== undefined ? sectionData.muted : true,
        loop: sectionData.loop || false,
    });

    // Handle file upload
    const handleUploadFile = (file) => {
        const body = new FormData();
        body.append('file', file);
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData(prev => ({ ...prev, thumbnail_image_url: res.data }));
        });
    };

    // Update parent component
    useEffect(() => {
        updateVideoSection(data);
    }, [data]);

    // Get YouTube thumbnail for preview
    const getYouTubeThumbnail = (url) => {
        const id = getYouTubeId(url);
        return id ? `https://img.youtube.com/vi/${id}/maxresdefault.jpg` : null;
    };

    // Get embed URL for preview
    const embedUrl = getVideoEmbedUrl(data.video_url, { autoplay: false, muted: true });
    const isValidVideo = !!embedUrl;

    const getVideoPlatform = (url) => {
        if (!url) return 'None';
        if (url.includes('youtube.com') || url.includes('youtu.be')) return 'YouTube';
        if (url.includes('vimeo.com') || url.includes('player.vimeo.com')) return 'Vimeo';
        return 'Other';
    };

    // Conditional fields for layout 2
    const renderConditionalFields = () => {
        if (data.layout !== "2") return null;

        return (
            <div>
                <div className="form-group">
                    <label>Sub Title</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.sub_title}
                        onChange={(e) => setData(prev => ({ ...prev, sub_title: e.target.value }))}
                    />
                </div>
                <div className="form-group">
                    <label>Action link text</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.action_text}
                        onChange={(e) => setData(prev => ({ ...prev, action_text: e.target.value }))}
                    />
                </div>
                <div className="form-group">
                    <label>Action link</label>
                    <input
                        type="text"
                        className="form-control"
                        value={data.action_url}
                        onChange={(e) => setData(prev => ({ ...prev, action_url: e.target.value }))}
                    />
                </div>
            </div>
        );
    };



    return (
        <div>
            <ul className="nav nav-tabs mb-3">
                <li className="nav-item" onClick={() => setTab('general')} style={{ cursor: "pointer" }}>
                    <span className={`nav-link ${tab === "general" ? "active" : ""}`}>General</span>
                </li>
                <li className="nav-item" onClick={() => setTab('spacing')} style={{ cursor: "pointer" }}>
                    <span className={`nav-link ${tab === "spacing" ? "active" : ""}`}>Spacing</span>
                </li>
            </ul>

            {tab === "general" ? (
                <div>
                    <div className="form-group">
                        <label>Select layout</label>
                        <select
                            className="form-control"
                            value={data.layout}
                            onChange={(e) => setData(prev => ({ ...prev, layout: e.target.value }))}
                        >
                            <option value="1">Style 1</option>
                            <option value="2">Style 2</option>
                            <option value="3">Style 3</option>
                        </select>
                    </div>

                    {data.layout !== "3" && (
                        <div className="form-group">
                            <label>Title</label>
                            <input
                                type="text"
                                className="form-control"
                                value={data.title}
                                onChange={(e) => setData(prev => ({ ...prev, title: e.target.value }))}
                            />
                        </div>
                    )}

                    {renderConditionalFields()}

                    <div className="form-group">
                        <label>Thumbnail Image</label>
                        <FileUpload
                            select={(file) => handleUploadFile(file)}
                            value={data.thumbnail_image_url}
                        />
                        <small className="text-muted">
                            {data.autoplay ? 'Thumbnail will be ignored for autoplay videos' : 'Thumbnail shown when autoplay is disabled'}
                        </small>
                    </div>

                    <div className="form-group">
                        <label>Video URL (YouTube or Vimeo)</label>
                        <input
                            type="text"
                            className="form-control"
                            value={data.video_url}
                            onChange={(e) => setData(prev => ({ ...prev, video_url: e.target.value }))}
                            placeholder="Paste YouTube or Vimeo URL here"
                        />
                        <small className="text-muted">
                            Platform: <strong>{getVideoPlatform(data.video_url)}</strong>
                            {isValidVideo && ' | Status: Supported'}
                        </small>
                    </div>

                    <div className="form-group">
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="autoplay"
                                checked={data.autoplay}
                                onChange={(e) => setData(prev => ({ ...prev, autoplay: e.target.checked }))}
                            />
                            <label className="form-check-label" htmlFor="autoplay">
                                Autoplay video (starts automatically)
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="muted"
                                checked={data.muted}
                                onChange={(e) => setData(prev => ({ ...prev, muted: e.target.checked }))}
                            />
                            <label className="form-check-label" htmlFor="muted">
                                Muted (required for autoplay)
                            </label>
                        </div>
                    </div>

                    <div className="form-group">
                        <div className="form-check">
                            <input
                                type="checkbox"
                                className="form-check-input"
                                id="loop"
                                checked={data.loop}
                                onChange={(e) => setData(prev => ({ ...prev, loop: e.target.checked }))}
                            />
                            <label className="form-check-label" htmlFor="loop">
                                Loop video
                            </label>
                        </div>
                    </div>

                    {/* Video Preview */}
                    {data.video_url && (
                        <div className="form-group">
                            <label>Video Preview</label>

                            {isValidVideo && embedUrl ? (
                                <div style={{
                                    width: '100%',
                                    maxWidth: '500px',
                                    aspectRatio: '16/9',
                                    backgroundColor: '#000',
                                    border: '1px solid #ddd',
                                    borderRadius: '4px',
                                    overflow: 'hidden'
                                }}>
                                    <iframe
                                        src={embedUrl}
                                        width="100%"
                                        height="100%"
                                        style={{
                                            border: 'none',
                                            width: '100%',
                                            height: '100%'
                                        }}
                                        allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                        allowFullScreen
                                        referrerPolicy="strict-origin-when-cross-origin"
                                        title="Video Preview"
                                    />
                                </div>
                            ) : (
                                <div style={{
                                    width: '100%',
                                    maxWidth: '500px',
                                    aspectRatio: '16/9',
                                    backgroundColor: '#f8f9fa',
                                    border: '2px dashed #dee2e6',
                                    borderRadius: '4px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    backgroundImage: data.thumbnail_image_url || getYouTubeThumbnail(data.video_url)
                                        ? `url(${data.thumbnail_image_url || getYouTubeThumbnail(data.video_url)})`
                                        : 'none',
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}>
                                    {!data.thumbnail_image_url && !getYouTubeThumbnail(data.video_url) && (
                                        <div className="text-center">
                                            <p className="text-muted mb-2">Video Preview</p>
                                            <small className="text-muted">
                                                {data.video_url ? 'Invalid or unsupported video URL' : 'Enter a video URL to see preview'}
                                            </small>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Warnings */}
                            {data.autoplay && !data.muted && (
                                <div className="alert alert-warning mt-2">
                                    <small>⚠️ For autoplay to work reliably, the video must be muted due to browser policies.</small>
                                </div>
                            )}

                            {data.video_url && !isValidVideo && (
                                <div className="alert alert-danger mt-2">
                                    <small>❌ Invalid or unsupported video URL. Please check the URL format.</small>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            ) : (
                <SpacingCustomize spacingCallback={spacingCallback} currentSection={currentSection} />
            )}
        </div>
    );
}
