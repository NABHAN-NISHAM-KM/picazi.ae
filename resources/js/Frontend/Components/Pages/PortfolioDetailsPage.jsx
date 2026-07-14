import React from "react";
import Button from "../Button";
import PageHeading from "../PageHeading";
import Div from "../Div";
import SectionHeading from "../SectionHeading";
import Spacing from "../Spacing";
import { useSelector } from "react-redux";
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

export default function PortfolioDetailsPage() {
    const portfolio = useSelector((state) => state.portfolioPage);

    // Debug - let's see what data we actually have
    console.log("=== Portfolio Debug ===");
    console.log("Full portfolio state:", portfolio);
    console.log("Portfolio details:", portfolio.portfolioDetails);
    console.log("Media type:", portfolio.portfolioDetails?.media_type);
    console.log("Video URL:", portfolio.portfolioDetails?.video_url);
    console.log("Thumbnail:", portfolio.portfolioDetails?.thumbnail_image);

    // page header data
    let pageHeaderData = {
        title: portfolio.portfolioDetails?.title,
        breadcrumb: [
            { label: "Home", url: "/" },
            { label: "Portfolio", url: route("blog.index") },
            { label: portfolio.portfolioDetails?.title, url: null },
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
    };

    // Simple function to get YouTube embed URL
    const getYouTubeEmbedUrl = (url) => {
        if (!url) return null;

        let videoId = "";
        if (url.includes("youtube.com/watch?v=")) {
            videoId = url.split("youtube.com/watch?v=")[1].split("&")[0];
        } else if (url.includes("youtu.be/")) {
            videoId = url.split("youtu.be/")[1].split("?")[0];
        }

        if (videoId) {
            return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}&controls=0&showinfo=0&rel=0&iv_load_policy=3`;
        }
        return null;
    };

    // Simple function to get Vimeo embed URL
    const getVimeoEmbedUrl = (url) => {
        if (!url) return null;

        const vimeoId = url.match(/vimeo\.com\/(\d+)/)?.[1];
        if (vimeoId) {
            return `https://player.vimeo.com/video/${vimeoId}?autoplay=1&muted=1&loop=1&background=1&controls=0`;
        }
        return null;
    };

    // Check if we have video content
    const hasVideo =
        portfolio.portfolioDetails?.media_type === "video" &&
        portfolio.portfolioDetails?.video_url;
    const hasImage =
        (!portfolio.portfolioDetails?.media_type ||
            portfolio.portfolioDetails?.media_type === "image") &&
        portfolio.portfolioDetails?.thumbnail_image;

    // Get embed URL
    let embedUrl = null;
    if (hasVideo) {
        const videoUrl = portfolio.portfolioDetails.video_url;
        if (videoUrl.includes("youtube") || videoUrl.includes("youtu.be")) {
            embedUrl = getYouTubeEmbedUrl(videoUrl);
        } else if (videoUrl.includes("vimeo")) {
            embedUrl = getVimeoEmbedUrl(videoUrl);
        }
    }

    console.log("=== Media Check ===");
    console.log("Has video:", hasVideo);
    console.log("Has image:", hasImage);
    console.log("Embed URL:", embedUrl);

    return (
        <>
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
                        allow="autoplay; fullscreen; picture-in-picture"
                        allowFullScreen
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

                    {/* Overlay content */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "60px",
                            left: "60px",
                            color: "white",
                            zIndex: 10,
                        }}
                    >
                        <p
                            style={{
                                fontSize: "14px",
                                textTransform: "uppercase",
                                letterSpacing: "2px",
                                margin: "0 0 10px 0",
                                opacity: 0.8,
                            }}
                        >
                            {portfolio.portfolioDetails?.sub_title ||
                                "PORTFOLIO"}
                        </p>
                        <h1
                            style={{
                                fontSize: "3.5rem",
                                fontWeight: "bold",
                                margin: 0,
                                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                            }}
                        >
                            {portfolio.portfolioDetails?.title ||
                                "Project Title"}
                        </h1>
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
                        backgroundImage: `url(${portfolio.portfolioDetails.thumbnail_image})`,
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

                    {/* Overlay content */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: "60px",
                            left: "60px",
                            color: "white",
                            zIndex: 10,
                        }}
                    >
                        <p
                            style={{
                                fontSize: "14px",
                                textTransform: "uppercase",
                                letterSpacing: "2px",
                                margin: "0 0 10px 0",
                                opacity: 0.8,
                            }}
                        >
                            {portfolio.portfolioDetails?.sub_title ||
                                "PORTFOLIO"}
                        </p>
                        <h1
                            style={{
                                fontSize: "3.5rem",
                                fontWeight: "bold",
                                margin: 0,
                                textShadow: "2px 2px 4px rgba(0,0,0,0.5)",
                            }}
                        >
                            {portfolio.portfolioDetails?.title ||
                                "Project Title"}
                        </h1>
                    </div>
                </div>
            ) : (
                // Fallback to regular page heading
                <PageHeading
                    data={pageHeaderData}
                    bgSrc="/static/service_hero_bg.jpeg"
                />
            )}

            {/* Content Section */}
            <Spacing lg="150" md="80" />
            <Div className="container">
                <Div className="row">
                    <Div className="col-lg-6">
                        <SectionHeading
                            title={portfolio.portfolioDetails?.title}
                            subtitle={portfolio.portfolioDetails?.sub_title}
                        >
                            <Spacing lg="40" md="20" />
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: portfolio.portfolioDetails?.details,
                                }}
                            ></div>
                        </SectionHeading>
                    </Div>
                    <Div className="col-lg-5 offset-lg-1">
                        <Spacing lg="60" md="40" />
                        <h2 className="cs-font_30 cs-font_26_sm cs-m0">
                            {portfolio.portfolioDetails?.project_info_text}
                        </h2>
                        <Spacing lg="50" md="30" />
                        <Div className="row">
                            {portfolio.portfolioDetails?.projectInfo?.map(
                                (item, index) => (
                                    <Div className="col-6" key={index}>
                                        <h3 className="cs-accent_color cs-font_22 cs-font_18_sm cs-m0">
                                            {item.infoTitle}:
                                        </h3>
                                        <p className="cs-m0">
                                            {item.infoValue}
                                        </p>
                                        <Spacing lg="30" md="30" />
                                    </Div>
                                ),
                            )}
                        </Div>
                    </Div>
                </Div>
                <Spacing lg="65" md="10" />
                <Div className="cs-page_navigation cs-center">
                    <Div>
                        <Button
                            btnLink="/portfolio/portfolio-details"
                            btnText="Prev Project"
                            variant="cs-type1"
                        />
                    </Div>
                    <Div>
                        <Button
                            btnLink="/portfolio/portfolio-details"
                            btnText="Next Project"
                        />
                    </Div>
                </Div>
            </Div>
            <Spacing lg="145" md="80" />

            {/* Dynamic sections - Fixed key issue */}
            {portfolio.sections?.map((section, index) => {
                const SectionComponent = sectionComponents[section.id];
                return SectionComponent ? (
                    <SectionComponent
                        key={`${section.id}-${index}`} // Fixed: unique key
                        sections_data={portfolio.sections_data}
                    />
                ) : null;
            })}
        </>
    );
}
