import React, { useEffect, useState } from "react";
import { produce } from "immer";
import { usePage } from "@inertiajs/react";
import { useDispatch } from "react-redux";
import {
    updatePageBreadcrumb,
    updatePageDescription,
    updatePageMetaDescription,
    updatePageMetaImage,
    updatePageMetaTags,
    updatePageMetaTitle,
    updatePageTitle,
    updatePageBreadcrumbMediaType,
    updatePageBreadcrumbImage,
    updatePageBreadcrumbVideo,
} from "@/Redux/features/pages/Page/page";
import Editor from "@/Admin/Components/Inputs/Editor";
import FileUpload from "@/Admin/Components/Inputs/FileUpload";

export default function PageDetailsCustomize() {
    const dispatch = useDispatch()
    const { errors, page } = usePage().props;
    const [data, setData] = useState({
        title: "",
        description: "",
        is_show_breadcrumb: false,
        breadcrumb_media_type: "image",
        breadcrumb_image: "",
        breadcrumb_video: "",
        meta_title: "",
        meta_tags: "",
        meta_description: "",
        meta_image: "",
    });

    // Validate video URL - Updated to support both YouTube and Vimeo
    const isValidVideoUrl = (url) => {
        if (!url) return false;
        const youtubePattern = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/.+/;
        const vimeoPattern = /^(https?:\/\/)?(www\.)?(vimeo\.com|player\.vimeo\.com)\/.+/;
        return youtubePattern.test(url) || vimeoPattern.test(url);
    };

    // Handle media type change
    const handleMediaTypeChange = (type) => {
        setData(produce((draft) => {
            draft.breadcrumb_media_type = type;
            if (type === 'image') {
                draft.breadcrumb_video = '';
            } else {
                draft.breadcrumb_image = '';
            }
        }));
    };

    // Handle upload breadcrumb image
    const handleUploadBreadcrumbImage = (file) => {
        const body = new FormData();
        body.append('file', file)
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData(produce((draft) => {
                draft.breadcrumb_image = res.data;
            }));
        })
    }

    // handle upload meta image
    const handleUploadMeta = (file) => {
        const body = new FormData();
        body.append('file', file)
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData({ ...data, meta_image: res.data })
        })
    }

    // update state
    useEffect(() => {
        dispatch(updatePageTitle(data.title))
        dispatch(updatePageDescription(data.description))
        dispatch(updatePageBreadcrumb(data.is_show_breadcrumb))
        dispatch(updatePageBreadcrumbMediaType(data.breadcrumb_media_type))
        dispatch(updatePageBreadcrumbImage(data.breadcrumb_image))
        dispatch(updatePageBreadcrumbVideo(data.breadcrumb_video))
        dispatch(updatePageMetaTitle(data.meta_title))
        dispatch(updatePageMetaDescription(data.meta_description))
        dispatch(updatePageMetaTags(data.meta_tags))
        dispatch(updatePageMetaImage(data.meta_image))
    }, [data])

    useEffect(() => {
        setData({
            title: page?.title,
            description: page?.content,
            is_show_breadcrumb: page?.is_show_breadcrumb,
            breadcrumb_media_type: page?.breadcrumb_media_type || 'image',
            breadcrumb_image: page?.breadcrumb_bg || '',  // ← Note: using breadcrumb_bg from DB
            breadcrumb_video: page?.breadcrumb_video || '',
            meta_title: page?.meta_title,
            meta_tags: page?.meta_tags,
            meta_description: page?.meta_description,
            meta_image: page?.meta_image,
        })
    }, [page])

    return (
        <>
            {/* Show Breadcrumb Toggle */}
            <div className="form-group">
                <label htmlFor="" style={{ display: "flex", gap: "10px" }}>Show Breadcrumb:
                    <div className={`yoo-switch ${data.is_show_breadcrumb ? "active" : ""}`} onClick={() => setData(produce((draft) => {
                        draft.is_show_breadcrumb = !draft.is_show_breadcrumb
                    }))}>
                        <div className="yoo-switch-in" />
                    </div>
                </label>
            </div>

            {/* Breadcrumb Media Settings - Only show if breadcrumb is enabled */}
            {data.is_show_breadcrumb && (
                <>
                    <div className="form-group">
                        <label style={{ fontWeight: "bold", marginBottom: "10px", display: "block" }}>
                            Breadcrumb Background
                        </label>

                        {/* Media Type Selection */}
                        <div style={{ display: "flex", gap: "20px", marginBottom: "15px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <input
                                    type="radio"
                                    id="breadcrumb_image_type"
                                    name="breadcrumb_media_type"
                                    value="image"
                                    checked={data.breadcrumb_media_type === 'image'}
                                    onChange={() => handleMediaTypeChange('image')}
                                />
                                <label htmlFor="breadcrumb_image_type" style={{ margin: 0, cursor: "pointer" }}>
                                    Image
                                </label>
                            </div>
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                                <input
                                    type="radio"
                                    id="breadcrumb_video_type"
                                    name="breadcrumb_media_type"
                                    value="video"
                                    checked={data.breadcrumb_media_type === 'video'}
                                    onChange={() => handleMediaTypeChange('video')}
                                />
                                <label htmlFor="breadcrumb_video_type" style={{ margin: 0, cursor: "pointer" }}>
                                    Video
                                </label>
                            </div>
                        </div>

                        {/* Conditional Media Input */}
                        {data.breadcrumb_media_type === 'image' ? (
                            <div className="form-group">
                                <label>Breadcrumb Background Image</label>
                                <FileUpload
                                    select={(file) => handleUploadBreadcrumbImage(file)}
                                    value={data.breadcrumb_image}
                                />
                                {errors?.breadcrumb_image && (
                                    <span className="text-danger">{errors?.breadcrumb_image}</span>
                                )}
                                <small className="form-text text-muted">
                                    Upload an image for the breadcrumb background
                                </small>
                            </div>
                        ) : (
                            <div className="form-group">
                                <label>Breadcrumb Video URL (YouTube or Vimeo)</label>
                                <textarea
                                    className="form-control"
                                    placeholder="Paste any YouTube or Vimeo video URL here:

YouTube Examples:
https://www.youtube.com/watch?v=dQw4w9WgXcQ
https://youtu.be/dQw4w9WgXcQ

Vimeo Examples:
https://vimeo.com/1041705028
https://player.vimeo.com/video/1041705028?autoplay=1&muted=1&loop=1&background=1&controls=0"
                                    value={data.breadcrumb_video}
                                    onChange={(e) => setData(produce((draft) => {
                                        draft.breadcrumb_video = e.target.value
                                    }))}
                                    rows="5"
                                    style={{ fontFamily: "monospace", fontSize: "12px", lineHeight: "1.5" }}
                                />
                                {data.breadcrumb_video && !isValidVideoUrl(data.breadcrumb_video) && (
                                    <span className="text-warning" style={{ display: "block", marginTop: "5px", fontSize: "14px" }}>
                                        ⚠️ Please enter a valid YouTube or Vimeo URL
                                    </span>
                                )}
                                {errors?.breadcrumb_video && (
                                    <span className="text-danger" style={{ display: "block", marginTop: "5px" }}>
                                        {errors?.breadcrumb_video}
                                    </span>
                                )}
                            </div>
                        )}
                    </div>
                    <hr style={{ margin: "20px 0" }} />
                </>
            )}

            {/* Title Field */}
            <div className="form-group">
                <label htmlFor="">Title</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.title = e.target.value
                }))} type="text" value={data.title} className="form-control" />
                {errors?.title && <span className="text-danger">{errors?.title}</span>}
            </div>

            {/* Description Field */}
            <div className="form-group">
                <label htmlFor="">Description</label>
                <Editor onChange={(data) => setData(produce((draft) => {
                    draft.description = data;
                }))} value={data.description ?? ""} />
                {errors?.description && <span className="text-danger">{errors?.description}</span>}
            </div>

            {/* SEO Section */}
            <hr style={{ margin: "20px 0" }} />
            <div className="form-group">
                <label htmlFor="" style={{ fontWeight: "bold" }}>SEO Details:</label>
            </div>

            <div className="form-group">
                <label htmlFor="">Meta Title</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.meta_title = e.target.value
                }))} type="text" value={data.meta_title} className="form-control" />
                {errors?.meta_title && <span className="text-danger">{errors?.meta_title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Meta Tags</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.meta_tags = e.target.value
                }))} type="text" value={data.meta_tags} className="form-control" />
                <span>Separate with comma</span>
                {errors?.meta_tags && <span className="text-danger">{errors?.meta_tags}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Meta Description</label>
                <textarea onChange={(e) => setData(produce((draft) => {
                    draft.meta_description = e.target.value
                }))} value={data.meta_description} className="form-control" />
                {errors?.meta_description && <span className="text-danger">{errors?.meta_description}</span>}
            </div>

            <div className="form-group">
                <label>Meta Image</label>
                <FileUpload select={(file) => handleUploadMeta(file)} value={data.meta_image} />
            </div>
        </>
    )
}
