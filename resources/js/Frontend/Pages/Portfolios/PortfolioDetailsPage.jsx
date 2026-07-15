import React, { useEffect, useState, useRef } from "react";
import Button from "@/Frontend/Components/Button";
import PageHeading from "@/Frontend/Components/PageHeading";
import Div from "@/Frontend/Components/Div";
import SectionHeading from "@/Frontend/Components/SectionHeading";
import Spacing from "@/Frontend/Components/Spacing";
import { useDispatch, useSelector } from "react-redux";
import HeroSection from "@/Frontend/Components/Sections/HeroSection";
import FunFactSection from "@/Frontend/Components/Sections/FunFactSection";
import ServiceSection from "@/Frontend/Components/Sections/ServicesSection";
import PortfolioSection from "@/Frontend/Components/Sections/PortfolioSection";
import AwardSection from "@/Frontend/Components/Sections/AwardSection";
import VideoSection from "@/Frontend/Components/Sections/VideoSection";
import TeamSection from "@/Frontend/Components/Sections/TeamSection";
import TestimonialSection from "@/Frontend/Components/Sections/TestimonialSection";
import BlogSection from "@/Frontend/Components/Sections/BlogSection";
import MovingTextSection from "@/Frontend/Components/Sections/MovingTextSection";
import PartnerSection from "@/Frontend/Components/Sections/PartnerSection";
import CTASection from "@/Frontend/Components/Sections/CTASection";
import PricingSection from "@/Frontend/Components/Sections/PricingSection";
import ContactSection from "@/Frontend/Components/Sections/ContactSection";
import CaseStudySection from "@/Frontend/Components/Sections/CaseStudySection";
import AboutSection from "@/Frontend/Components/Sections/AboutSection";
import FrontendLayout from "@/Frontend/Layouts/FrontendLayout";
import { Head, usePage } from "@inertiajs/react";
import {
    updatePortfolioDetails,
    updatePortfolioSection,
    updatePortfolioSectionsData,
} from "@/Redux/features/pages/Portfolio/portfolio";
import WhyChooseUsSection from "@/Frontend/Components/Sections/WhyChooseUsSection";
import FaqSection from "@/Frontend/Components/Sections/FaqSection";
import PhotoGallerySection from "@/Frontend/Components/Sections/PhotoGallerySection";
import WorkingProgressSection from "@/Frontend/Components/Sections/WorkingProgressSection";
import BannerSection from "@/Frontend/Components/Sections/BannerSection";
import ResumeSection from "@/Frontend/Components/Sections/ResumeSection";
import normalizeMediaUrl from "@/utils/normalizeMediaUrl";
import { getVideoEmbedUrl } from "@/utils/videoUtils";

// Reusable text block that highlights words (grey -> white) based on how much
// of it is scrolled into view. Used for both the Details section and each
// image block's description so they share the exact same design.
function ScrollHighlightText({ text, style }) {
    const ref = useRef(null);
    const [highlightedWords, setHighlightedWords] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;

            const rect = ref.current.getBoundingClientRect();
            const windowHeight = window.innerHeight;

            const visibleTop = Math.max(0, -rect.top);
            const visibleBottom = Math.min(rect.height, windowHeight - rect.top);
            const visibleHeight = Math.max(0, visibleBottom - visibleTop);
            const visibleRatio = rect.height ? visibleHeight / rect.height : 0;

            const totalWords = ref.current.querySelectorAll(".word").length;
            setHighlightedWords(Math.floor(visibleRatio * totalWords));
        };

        window.addEventListener("scroll", handleScroll);
        handleScroll(); // Initial call

        return () => window.removeEventListener("scroll", handleScroll);
    }, [text]);

    const renderWords = () => {
        if (!text) return "";

        const plainText = text.replace(/<[^>]*>/g, "");
        const words = plainText.split(/(\s+)/);

        return words.map((word, index) => {
            if (word.trim() === "") return word; // Return spaces as-is

            const wordIndex = Math.floor(index / 2); // Account for spaces
            const isHighlighted = wordIndex < highlightedWords;

            return (
                <span
                    key={index}
                    className="word"
                    style={{
                        color: isHighlighted
                            ? "#ffffff"
                            : "rgba(255, 255, 255, 0.3)",
                        transition: "color 0.1s ease-out",
                    }}
                >
                    {word}
                </span>
            );
        });
    };

    return (
        <div ref={ref} style={style}>
            {renderWords()}
        </div>
    );
}

export default function PortfolioDetailsPage() {
    const portfolio = useSelector((state) => state.portfolioPage);
    const {
        portfolio: portfolioData,
        nextPortfolio,
        prevPortfolio,
    } = usePage().props;
    const dispatch = useDispatch();
    const heroImageUrl = normalizeMediaUrl(
        portfolio.portfolioDetails?.thumbnail_image,
    );

    // page header data
    let pageHeaderData = {
        title: portfolio?.portfolioDetails?.title,
        breadcrumb: [
            { label: "Home", url: "/" },
            { label: portfolio?.portfolioDetails?.title, url: null },
        ],
    };

    const sectionComponents = {
        Hero: HeroSection,
        FunFact: FunFactSection,
        Service: ServiceSection,
        Portfolio: PortfolioSection,
        Award: AwardSection,
        Video: VideoSection,
        Team: TeamSection,
        Testimonial: TestimonialSection,
        Blog: BlogSection,
        MovingText: MovingTextSection,
        Partner: PartnerSection,
        CTA: CTASection,
        Pricing: PricingSection,
        Contact: ContactSection,
        CaseStudy: CaseStudySection,
        About: AboutSection,
        WhyChooseUs: WhyChooseUsSection,
        Faq: FaqSection,
        PhotoGallery: PhotoGallerySection,
        WorkingProgress: WorkingProgressSection,
        Banner: BannerSection,
        Resume: ResumeSection,
    };



    // Check if we have video content
    const hasVideo =
        portfolio.portfolioDetails?.media_type === "video" &&
        portfolio.portfolioDetails?.video_url;
    const hasImage =
        (!portfolio.portfolioDetails?.media_type ||
            portfolio.portfolioDetails?.media_type === "image") &&
        heroImageUrl;

    // Get embed URL
    let embedUrl = null;
    if (hasVideo) {
        embedUrl = getVideoEmbedUrl(portfolio.portfolioDetails.video_url, { background: true });
    }

    // update portfolio data to state
    useEffect(() => {
        if (portfolioData) {
            dispatch(
                updatePortfolioDetails({
                    title: portfolioData.title,
                    sub_title: portfolioData.sub_title,
                    media_type: portfolioData.media_type || "image",
                    thumbnail_image: portfolioData.thumbnail_image,
                    video_url: portfolioData.video_url || "",
                    category: portfolioData.category_id,
                    is_show_breadcrumb: portfolioData.is_show_breadcrumb,
                    project_info_text: portfolioData.project_info_text,
                    projectInfo: portfolioData.project_info,
                    details: portfolioData.content,
                    image_blocks: portfolioData.image_blocks || [],
                }),
            );

            // update sections
            dispatch(updatePortfolioSection(portfolioData.sections));
            dispatch(updatePortfolioSectionsData(portfolioData.sections_data));
        }
    }, [portfolioData, dispatch]);

    return (
        <FrontendLayout>
            <Head>
                <title>{portfolioData?.title}</title>
                <meta
                    name="description"
                    content={portfolioData?.meta_description}
                />

                <meta itemProp="name" content={portfolioData?.meta_title} />
                <meta
                    itemProp="description"
                    content={portfolioData?.meta_description}
                />
                <meta
                    itemProp="image"
                    content={portfolioData?.meta_image_url}
                />

                <meta
                    property="og:url"
                    content={
                        typeof window !== "undefined"
                            ? window.location.href
                            : ""
                    }
                />
                <meta property="og:title" content={portfolioData?.meta_title} />
                <meta
                    property="og:description"
                    content={portfolioData?.meta_description}
                />
                <meta
                    property="og:image"
                    content={portfolioData?.meta_image_url}
                />

                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content={portfolioData?.meta_title}
                />
                <meta
                    name="twitter:description"
                    content={portfolioData?.meta_description}
                />
                <meta
                    name="twitter:image"
                    content={portfolioData?.meta_image_url}
                />
            </Head>

            {/* Add CSS for animations */}
            <style>{`
                @keyframes bounce {
                    0%,
                    20%,
                    50%,
                    80%,
                    100% {
                        transform: translateY(0);
                    }
                    40% {
                        transform: translateY(-10px);
                    }
                    60% {
                        transform: translateY(-5px);
                    }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                .hero-text {
                    animation: fadeInUp 1s ease-out 0.5s both;
                }
            `}</style>

            {/* Hero Section with Video or Image */}
            {hasVideo && embedUrl ? (
                // Full-screen video
                <div
                    className="cs-hero_video_wrap"
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "100vh",
                        overflow: "hidden",
                        backgroundColor: "#000",
                    }}
                >
                    <iframe
                        src={embedUrl}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        allowFullScreen
                        referrerPolicy="strict-origin-when-cross-origin"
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
                        }}
                    ></iframe>

                    {/* Text overlay */}
                    <div
                        className="hero-text"
                        style={{
                            position: "absolute",
                            bottom: "80px",
                            left: "60px",
                            color: "white",
                            zIndex: 10,
                            maxWidth: "800px",
                        }}
                    >
                        {/* Subtitle */}
                        <p
                            style={{
                                fontSize: "13px",
                                fontWeight: "600",
                                letterSpacing: "3px",
                                textTransform: "uppercase",
                                margin: "0 0 15px 0",
                                opacity: "0.85",
                                fontFamily: "inherit",
                            }}
                        >
                            {portfolio.portfolioDetails?.sub_title ||
                                "PORTFOLIO"}
                        </p>

                        {/* Main title */}
                        <h1
                            style={{
                                fontSize: "clamp(3rem, 4vw, 4rem)",
                                fontWeight: "700",
                                margin: "0",
                                lineHeight: "1.1",
                                textShadow: "2px 2px 8px rgba(0,0,0,0.4)",
                                fontFamily: "inherit",
                                color: "#ffffff",
                            }}
                        >
                            {portfolio.portfolioDetails?.title ||
                                "Project Title"}
                        </h1>
                    </div>

                    {/* Scroll indicator */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "40px",
                            right: "60px",
                            color: "white",
                            zIndex: 10,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            animation: "bounce 2s infinite",
                        }}
                    >
                        <div
                            style={{
                                width: "1px",
                                height: "40px",
                                backgroundColor: "rgba(255, 255, 255, 0.6)",
                                marginBottom: "8px",
                            }}
                        ></div>
                        <div
                            style={{
                                width: "20px",
                                height: "20px",
                                borderRadius: "50%",
                                border: "2px solid rgba(255, 255, 255, 0.6)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "10px",
                            }}
                        >
                            ↓
                        </div>
                    </div>
                </div>
            ) : hasImage ? (
                // Full-screen image
                <div
                    className="cs-hero_image_wrap"
                    style={{
                        position: "relative",
                        width: "100%",
                        height: "100vh",
                        backgroundImage: `url(${heroImageUrl})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        backgroundRepeat: "no-repeat",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            top: 0,
                            left: 0,
                            width: "100%",
                            height: "100%",
                            backgroundColor: "rgba(0, 0, 0, 0.3)",
                        }}
                    ></div>

                    {/* Text overlay */}
                    <div
                        className="hero-text"
                        style={{
                            position: "absolute",
                            bottom: "80px",
                            left: "60px",
                            color: "white",
                            zIndex: 10,
                            maxWidth: "800px",
                        }}
                    >
                        {/* Subtitle */}
                        <p
                            style={{
                                fontSize: "13px",
                                fontWeight: "600",
                                letterSpacing: "3px",
                                textTransform: "uppercase",
                                margin: "0 0 15px 0",
                                opacity: "0.85",
                                fontFamily: "inherit",
                            }}
                        >
                            {portfolio.portfolioDetails?.sub_title ||
                                "PORTFOLIO"}
                        </p>

                        {/* Main title */}
                        <h1
                            style={{
                                fontSize: "clamp(3rem, 6vw, 4rem)",
                                fontWeight: "700",
                                margin: "0",
                                lineHeight: "1.1",
                                textShadow: "2px 2px 8px rgba(0,0,0,0.4)",
                                fontFamily: "inherit",
                                color: "#ffffff",
                            }}
                        >
                            {portfolio.portfolioDetails?.title ||
                                "Project Title"}
                        </h1>
                    </div>

                    {/* Scroll indicator */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "40px",
                            right: "60px",
                            color: "white",
                            zIndex: 10,
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            animation: "bounce 2s infinite",
                        }}
                    >
                        <div
                            style={{
                                width: "1px",
                                height: "40px",
                                backgroundColor: "rgba(255, 255, 255, 0.6)",
                                marginBottom: "8px",
                            }}
                        ></div>
                        <div
                            style={{
                                width: "20px",
                                height: "20px",
                                borderRadius: "50%",
                                border: "2px solid rgba(255, 255, 255, 0.6)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "10px",
                            }}
                        >
                            ↓
                        </div>
                    </div>
                </div>
            ) : (
                // Fallback to regular page heading
                portfolio.portfolioDetails?.is_show_breadcrumb && (
                    <PageHeading
                        data={pageHeaderData}
                        bgSrc="/static/service_hero_bg.jpeg"
                    />
                )
            )}

            {/* Full-screen Text Section with Scroll Highlighting */}
            {portfolio.portfolioDetails?.details && (
                <div
                    style={{
                        width: "100%",
                        backgroundColor: "#1a1a1a",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "70px 60px 60px",
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            maxWidth: "1200px",
                            width: "100%",
                        }}
                    >
                        {/* Animated Text */}
                        <ScrollHighlightText
                            text={portfolio.portfolioDetails?.details}
                            style={{
                                fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
                                lineHeight: "1.6",
                                fontWeight: "400",
                                fontFamily: "inherit",
                            }}
                        />
                    </div>
                </div>
            )}

            {/* Image Blocks: repeatable sections, each with up to 4 images and/or a
                description. Blocks with no images show the description only. */}
            {portfolio.portfolioDetails?.image_blocks?.map((block, blockIndex) => {
                const images = (block?.images || []).filter((img) => !!img);
                const hasImages = images.length > 0;
                const hasDescription = !!(block?.description && block.description.trim());

                if (!hasImages && !hasDescription) return null;

                return (
                    <div
                        key={`image-block-${blockIndex}`}
                        style={{
                            width: "100%",
                            backgroundColor: "#1a1a1a",
                            display: "flex",
                            justifyContent: "center",
                            padding: "0px 60px 60px",
                        }}
                    >
                        <div style={{ maxWidth: "1200px", width: "100%" }}>
                            {hasImages &&
                                (images.length === 4 ? (
                                    // Bento layout: tall top row (2 near-square
                                    // images) + shorter bottom row (2 wide images).
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns: "1fr 1fr",
                                            gap: "18px",
                                            maxWidth: "820px",
                                            margin: "0 auto",
                                        }}
                                    >
                                        {images.map((img, imageIndex) => (
                                            <img
                                                key={imageIndex}
                                                src={normalizeMediaUrl(img)}
                                                alt={`Block ${blockIndex + 1} image ${imageIndex + 1}`}
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    aspectRatio:
                                                        imageIndex < 2
                                                            ? "8 / 9"
                                                            : "13 / 7",
                                                    objectFit: "cover",
                                                    display: "block",
                                                }}
                                            />
                                        ))}
                                    </div>
                                ) : (
                                    <div
                                        style={{
                                            display: "grid",
                                            gridTemplateColumns:
                                                images.length === 1
                                                    ? "1fr"
                                                    : "repeat(2, 1fr)",
                                            gap: "18px",
                                            maxWidth: "820px",
                                            margin: "0 auto",
                                        }}
                                    >
                                        {images.map((img, imageIndex) => (
                                            <img
                                                key={imageIndex}
                                                src={normalizeMediaUrl(img)}
                                                alt={`Block ${blockIndex + 1} image ${imageIndex + 1}`}
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    aspectRatio: "4 / 3",
                                                    objectFit: "cover",
                                                    display: "block",
                                                }}
                                            />
                                        ))}
                                    </div>
                                ))}

                            {hasDescription && (
                                <ScrollHighlightText
                                    text={block.description}
                                    style={{
                                        fontSize: "clamp(1.2rem, 2.5vw, 2rem)",
                                        lineHeight: "1.6",
                                        fontWeight: "400",
                                        fontFamily: "inherit",
                                        marginTop: hasImages ? "60px" : 0,
                                    }}
                                />
                            )}
                        </div>
                    </div>
                );
            })}

            {/* Project Info Section */}
            {portfolio.portfolioDetails?.projectInfo?.length > 0 && (
                <div
                    style={{
                        width: "100%",
                        minHeight: "55vh",
                        backgroundColor: "#000",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "55px 60px",
                    }}
                >
                    <div
                        style={{
                            maxWidth: "1200px",
                            width: "100%",
                        }}
                    >
                        <h2
                            style={{
                                fontSize: "clamp(2rem, 3vw, 3rem)",
                                fontWeight: "700",
                                color: "#ffffff",
                                marginBottom: "60px",
                                textAlign: "center",
                            }}
                        >
                            {portfolio.portfolioDetails?.project_info_text ||
                                "Project Info"}
                        </h2>

                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fit, minmax(300px, 1fr))",
                                gap: "40px",
                                marginTop: "60px",
                            }}
                        >
                            {portfolio.portfolioDetails.projectInfo.map(
                                (item, index) => (
                                    <div
                                        key={index}
                                        style={{
                                            padding: "30px",
                                            backgroundColor:
                                                "rgba(255, 255, 255, 0.05)",
                                            borderRadius: "10px",
                                            border: "1px solid rgba(255, 255, 255, 0.1)",
                                        }}
                                    >
                                        <h3
                                            style={{
                                                fontSize: "1.2rem",
                                                fontWeight: "600",
                                                color: "#ffffff",
                                                marginBottom: "15px",
                                                opacity: "0.8",
                                            }}
                                        >
                                            {item.infoTitle}
                                        </h3>
                                        <p
                                            style={{
                                                fontSize: "1.4rem",
                                                fontWeight: "500",
                                                color: "#ffffff",
                                                margin: "0",
                                            }}
                                        >
                                            {item.infoValue}
                                        </p>
                                    </div>
                                ),
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Dynamic sections */}
            {portfolio.sections?.map((section, index) => {
                const SectionComponent = sectionComponents[section.id];
                return SectionComponent ? (
                    <Div
                        key={`section-${section.id}-${index}`}
                        className={`arino_${section.id.toLowerCase()}`}
                    >
                        <Spacing
                            lg={section.spacing?.top?.lg ?? 0}
                            md={section.spacing?.top?.md ?? 0}
                        />
                        <SectionComponent
                            sections_data={portfolio.sections_data}
                        />
                        <Spacing
                            lg={section.spacing?.bottom?.lg ?? 0}
                            md={section.spacing?.bottom?.md ?? 0}
                        />
                    </Div>
                ) : null;
            })}
        </FrontendLayout>
    );
}
