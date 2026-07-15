import FileUpload from "@/Admin/Components/Inputs/FileUpload";
import React, {useEffect, useState} from "react";
import {produce} from "immer";
import {IonIcon} from "@ionic/react";
import {trashOutline} from "ionicons/icons";
import {usePage} from "@inertiajs/react";
import CustomSelect from "@/Admin/Components/Inputs/CustomSelect";
import {useDispatch, useSelector} from "react-redux";
import {updatePortfolioDetails} from "@/Redux/features/pages/Portfolio/portfolio";
import { getYouTubeId, getVimeoId } from "@/utils/videoUtils";

export default function PortfolioDetails(){
    const dispatch = useDispatch()
    const {categories, errors, portfolio} = usePage().props;
    const [data, setData] = useState({
        title: "",
        sub_title: "",
        is_show_breadcrumb: false,
        media_type: "image", // New field: 'image' or 'video'
        thumbnail_image: "",
        video_url: "", // New field for video URLs
        category: "",
        details: "",
        image_blocks: [],
        project_info_text: "Project Info -",
        projectInfo: [],
        meta_title: "",
        meta_tags: "",
        meta_description: "",
        meta_image: "",
    });

    // Handle media type change
    const handleMediaTypeChange = (type) => {
        setData(produce((draft) => {
            draft.media_type = type;
            // Clear the other media field when switching
            if (type === 'image') {
                draft.video_url = "";
            } else {
                draft.thumbnail_image = "";
            }
        }));
    };

    // Validate video URL
    const isValidVideoUrl = (url) => {
        return !!getYouTubeId(url) || !!getVimeoId(url);
    };

    // handle add new
    const handleAddNew = () => {
        setData(produce((draft) => {
            draft.projectInfo.push({infoTitle: "", infoValue: ""})
        }))
    }

    // handle upload file
    const handleUploadFile = (field, file) => {
        const body = new FormData();
        body.append('file', file)
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData(produce((draft) => {
                draft[field] = res.data
            }))
        })
    }

    // handle upload meta image
    const handleUploadMeta = (file) => {
        const body = new FormData();
        body.append('file', file)
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData({...data, meta_image: res.data})
        })
    }

    // handle remove Info
    const removeInfo = (index) => {
        setData(produce((draft) => {
            draft.projectInfo.splice(index, 1)
        }))
    }

    // ---- Image blocks (repeatable: up to 4 images + a description) ----

    // create an empty image block
    const emptyImageBlock = () => ({ images: ["", "", "", ""], description: "" })

    // handle add new image block
    const addImageBlock = () => {
        setData(produce((draft) => {
            draft.image_blocks.push(emptyImageBlock())
        }))
    }

    // handle duplicate an existing image block
    const duplicateImageBlock = (index) => {
        setData(produce((draft) => {
            draft.image_blocks.splice(index + 1, 0, JSON.parse(JSON.stringify(draft.image_blocks[index])))
        }))
    }

    // handle remove image block
    const removeImageBlock = (index) => {
        setData(produce((draft) => {
            draft.image_blocks.splice(index, 1)
        }))
    }

    // handle upload image inside a block
    const handleUploadBlockImage = (blockIndex, imageIndex, file) => {
        const body = new FormData();
        body.append('file', file)
        axios.post(route('admin.pages.upload.file'), body).then((res) => {
            setData(produce((draft) => {
                if (!draft.image_blocks[blockIndex].images) {
                    draft.image_blocks[blockIndex].images = ["", "", "", ""]
                }
                draft.image_blocks[blockIndex].images[imageIndex] = res.data
            }))
        })
    }

    // handle remove image inside a block
    const removeBlockImage = (blockIndex, imageIndex) => {
        setData(produce((draft) => {
            draft.image_blocks[blockIndex].images[imageIndex] = ""
        }))
    }

    // handle block description change
    const handleBlockDescription = (blockIndex, value) => {
        setData(produce((draft) => {
            draft.image_blocks[blockIndex].description = value
        }))
    }

    // update state
    useEffect(() => {
        dispatch(updatePortfolioDetails(data))
    }, [data])

    useEffect(() => {
        if (portfolio){
            setData({
                title: portfolio.title || "",
                sub_title: portfolio.sub_title || "",
                media_type: portfolio.media_type || 'image',
                thumbnail_image: portfolio.thumbnail_image || "",
                video_url: portfolio.video_url || '',
                is_show_breadcrumb: portfolio.is_show_breadcrumb || false,
                category: portfolio.category_id || "",
                project_info_text: portfolio.project_info_text || "",
                projectInfo: portfolio.project_info || [],
                details: portfolio.content || "",
                image_blocks: portfolio.image_blocks || [],
                meta_title: portfolio.meta_title || "",
                meta_description: portfolio.meta_description || "",
                meta_image: portfolio.meta_image || "",
                meta_tags: portfolio.meta_tags || "",
            })
        }
    }, [portfolio])

    return(
        <>
            <div className="form-group">
                <label htmlFor="" style={{display: "flex", gap: "10px"}}>Show Breadcrumb:
                    <div className={`yoo-switch ${data.is_show_breadcrumb ? "active" : ""}`} onClick={() => setData(produce((draft) => {
                        draft.is_show_breadcrumb = !draft.is_show_breadcrumb
                    }))}>
                        <div className="yoo-switch-in" />
                    </div>
                </label>
            </div>

            {/* Media Type Selection */}
            <div className="form-group">
                <label>Media Type</label>
                <div style={{display: "flex", gap: "20px", marginTop: "10px"}}>
                    <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <input
                            type="radio"
                            id="image_type"
                            name="media_type"
                            value="image"
                            checked={data.media_type === 'image'}
                            onChange={() => handleMediaTypeChange('image')}
                        />
                        <label htmlFor="image_type">Image</label>
                    </div>
                    <div style={{display: "flex", alignItems: "center", gap: "8px"}}>
                        <input
                            type="radio"
                            id="video_type"
                            name="media_type"
                            value="video"
                            checked={data.media_type === 'video'}
                            onChange={() => handleMediaTypeChange('video')}
                        />
                        <label htmlFor="video_type">Video</label>
                    </div>
                </div>
            </div>

            {/* Conditional Media Input */}
            {data.media_type === 'image' ? (
                    <div className="form-group">
                        <label>Thumbnail Image 1</label>
                        <FileUpload select={(file) => handleUploadFile('thumbnail_image', file)} onRemove={() => setData(produce((draft) => { draft.thumbnail_image = "" }))} value={data.thumbnail_image}/>
                        {errors?.thumbnail_image && <span className="text-danger">{errors?.thumbnail_image}</span>}
                    </div>
            ) : (
                <div className="form-group">
                    <label>Video URL (YouTube or Vimeo)</label>
                    <input
                        type="url"
                        className="form-control"
                        placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
                        value={data.video_url || ""}
                        onChange={(e) => setData(produce((draft) => {
                            draft.video_url = e.target.value
                        }))}
                    />
                    {data.video_url && !isValidVideoUrl(data.video_url) && (
                        <span className="text-warning">Please enter a valid YouTube or Vimeo URL</span>
                    )}
                    {errors?.video_url && <span className="text-danger">{errors?.video_url}</span>}
                </div>
            )}

            <div className="form-group">
                <label htmlFor="">Select Category</label>
                <CustomSelect
                    options={categories.data}
                    placeholder="Select category"
                    onSelect={(e) => setData(produce((draft) => {
                        draft.category = e;
                    }))} value={data.category} />
                {errors?.category && <span className="text-danger">{errors?.category}</span>}
            </div>

            {/* Rest of your existing form fields remain the same */}
            <div className="form-group">
                <label htmlFor="">Title</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.title = e.target.value
                }))} type="text" value={data.title || ""} className="form-control"/>
                {errors?.title && <span className="text-danger">{errors?.title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Sub Title</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.sub_title = e.target.value
                }))} type="text" value={data.sub_title || ""} className="form-control"/>
                {errors?.sub_title && <span className="text-danger">{errors?.sub_title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Details</label>
                <textarea onChange={(e) => setData(produce((draft) => {
                    draft.details = e.target.value
                }))} value={data.details || ""} className="form-control"></textarea>
                {errors?.details && <span className="text-danger">{errors?.details}</span>}
            </div>

            {/* Image Blocks: repeatable sections, each with up to 4 images + a description.
                Leave images empty to show the description only on the frontend. */}
            <div className="form-group">
                <label htmlFor="">Image Blocks (4 images + description):</label>
            </div>
            {data.image_blocks.map((block, blockIndex) => (
                <div
                    key={blockIndex}
                    style={{
                        position: "relative",
                        border: "1px solid #e5e5e5",
                        borderRadius: "8px",
                        padding: "15px",
                        marginBottom: "20px",
                    }}
                >
                    <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px"}}>
                        <strong>Block {blockIndex + 1}</strong>
                        <div style={{display: "flex", gap: "8px"}}>
                            <button
                                type="button"
                                className="btn btn-sm btn-secondary"
                                onClick={() => duplicateImageBlock(blockIndex)}
                            >
                                Duplicate
                            </button>
                            <button
                                type="button"
                                className="btn btn-sm btn-danger"
                                onClick={() => removeImageBlock(blockIndex)}
                            >
                                <IonIcon icon={trashOutline} />
                            </button>
                        </div>
                    </div>
                    <div className="row">
                        {[0, 1, 2, 3].map((imageIndex) => (
                            <div className="col-md-6" key={imageIndex}>
                                <div className="form-group">
                                    <label htmlFor="">Image {imageIndex + 1}</label>
                                    <FileUpload
                                        select={(file) => handleUploadBlockImage(blockIndex, imageIndex, file)}
                                        onRemove={() => removeBlockImage(blockIndex, imageIndex)}
                                        value={block.images?.[imageIndex] || ""}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="form-group">
                        <label htmlFor="">Description</label>
                        <textarea
                            className="form-control"
                            value={block.description || ""}
                            onChange={(e) => handleBlockDescription(blockIndex, e.target.value)}
                        ></textarea>
                    </div>
                </div>
            ))}
            <div className="text-center">
                <button type="button" className="btn btn-sm btn-primary" onClick={addImageBlock}>Add Image Block</button>
            </div>
            <br/>

            <div className="form-group">
                <label htmlFor="">Project Info Text</label>
                <input value={data.project_info_text || ""} onChange={(e) => setData(produce((draft) => {
                    draft.project_info_text = e.target.value
                }))} type="text" className="form-control"/>
            </div>

            <div className="form-group">
                <label htmlFor="">Infos: </label>
            </div>
            {data.projectInfo.map((item, index) => (
                <div style={{position: "relative"}} key={index}>
                    <div className="row">
                        <div className="col-md-6">
                            <div className="form-group">
                                <label htmlFor="">Info Title</label>
                                <input value={item.infoTitle || ""} type="text" className="form-control" onChange={(e) => setData(produce((draft) => {
                                    draft.projectInfo[index].infoTitle = e.target.value
                                }))}/>
                            </div>
                        </div>
                        <div className="col-md-6">
                            <div className="form-group">
                                <label htmlFor="">Info Value</label>
                                <input value={item.infoValue || ""} type="text" className="form-control" onChange={(e) => setData(produce((draft) => {
                                    draft.projectInfo[index].infoValue = e.target.value
                                }))}/>
                            </div>
                        </div>
                    </div>
                    <button className="remove-button" onClick={() => removeInfo(index)}>
                        <IonIcon icon={trashOutline} />
                    </button>
                </div>
            ))}

            <div className="text-center">
                <button className="btn btn-sm btn-primary" onClick={handleAddNew}>Add New</button>
            </div>
            <br/>

            {/* SEO section remains the same */}
            <div className="form-group"><label htmlFor="">SEO Details: </label></div>
            <div className="form-group">
                <label htmlFor="">Meta Title</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.meta_title = e.target.value
                }))} type="text" value={data.meta_title || ""} className="form-control"/>
                {errors?.meta_title && <span className="text-danger">{errors?.meta_title}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Meta Tags</label>
                <input onChange={(e) => setData(produce((draft) => {
                    draft.meta_tags = e.target.value
                }))} type="text" value={data.meta_tags || ""} className="form-control"/>
                <span>Separate with coma</span>
                {errors?.meta_tags && <span className="text-danger">{errors?.meta_tags}</span>}
            </div>

            <div className="form-group">
                <label htmlFor="">Meta Description</label>
                <textarea onChange={(e) => setData(produce((draft) => {
                    draft.meta_description = e.target.value
                }))} value={data.meta_description || ""} className="form-control"/>
                {errors?.meta_description && <span className="text-danger">{errors?.meta_description}</span>}
            </div>

            <div className="form-group">
                <label>Meta Image</label>
                <FileUpload select={(file) => handleUploadMeta(file)} onRemove={() => setData(produce((draft) => { draft.meta_image = "" }))} value={data.meta_image}/>
            </div>
        </>
    )
}
