import React, {useEffect} from 'react';
import FrontendLayout from "@/Frontend/Layouts/FrontendLayout";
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
import WhyChooseUsSection from "@/Frontend/Components/Sections/WhyChooseUsSection";
import FaqSection from "@/Frontend/Components/Sections/FaqSection";
import PageHeading from "@/Frontend/Components/PageHeading";
import {useDispatch, useSelector} from "react-redux";
import {Head, usePage} from "@inertiajs/react";
import Spacing from "@/Frontend/Components/Spacing";
import {
    updatePageBreadcrumb,
    updatePageBreadcrumbMediaType,
    updatePageBreadcrumbImage,
    updatePageBreadcrumbVideo,
    updatePageDescription,
    updatePageMetaDescription,
    updatePageMetaImage,
    updatePageMetaTags,
    updatePageMetaTitle,
    updatePageSection,
    updatePageSectionsData,
    updatePageTitle
} from "@/Redux/features/pages/Page/page";
import PhotoGallerySection from "@/Frontend/Components/Sections/PhotoGallerySection";
import WorkingProgressSection from "@/Frontend/Components/Sections/WorkingProgressSection";
import BannerSection from "@/Frontend/Components/Sections/BannerSection";
import ResumeSection from "@/Frontend/Components/Sections/ResumeSection";

export default function FaqPage() {
    const {sections, description, title, sections_data, is_show_breadcrumb} = useSelector((state) => state.pages) || {}
    const {page} = usePage().props
    const dispatch = useDispatch();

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

    // page header data
    let pageHeaderData = {
        title: title,
        breadcrumb: [
            { label: 'Home', url: '/' },
            { label: title, url: '#' },
        ]
    };

    // ← ADD THIS FUNCTION: Get breadcrumb media dynamically from page data
const getBreadcrumbMedia = () => {
    console.log('=== DEBUG BREADCRUMB MEDIA ===');
    console.log('Media type:', page?.breadcrumb_media_type);
    console.log('Image path:', page?.breadcrumb_bg);  // ← CHANGED
    console.log('Video URL:', page?.breadcrumb_video);

    if (page?.breadcrumb_video && page?.breadcrumb_video.trim() !== '') {
        console.log('✅ Using VIDEO');
        return {
            type: 'video',
            bgSrc: '/static/blog_hero_bg.jpeg',
            bgVideo: page.breadcrumb_video
        };
    }
    else if (page?.breadcrumb_bg && page?.breadcrumb_bg.trim() !== '') {  // ← CHANGED
        console.log('✅ Using IMAGE:', page.breadcrumb_bg);
        return {
            type: 'image',
            bgSrc: page.breadcrumb_bg,  // ← CHANGED
            bgVideo: null
        };
    }

    console.log('⚠️ Using DEFAULT fallback');
    return {
        type: 'image',
        bgSrc: '/static/blog_hero_bg.jpeg',
        bgVideo: null
    };
};

    const breadcrumbMedia = getBreadcrumbMedia();

console.log('Page Data:', page);
console.log('Breadcrumb Media Type:', page?.breadcrumb_media_type);
console.log('Breadcrumb Image:', page?.breadcrumb_bg);
console.log('Breadcrumb Video:', page?.breadcrumb_video);
console.log('Calculated Breadcrumb Media:', breadcrumbMedia);

    useEffect(() => {
        if (page){
            dispatch(updatePageTitle(page?.title))
            dispatch(updatePageSection(page?.sections))
            dispatch(updatePageDescription(page?.content))
            dispatch(updatePageSectionsData(page?.sections_data))
            dispatch(updatePageBreadcrumb(page?.is_show_breadcrumb))
            dispatch(updatePageBreadcrumbMediaType(page?.breadcrumb_media_type || 'image'))  // ← ADD
            dispatch(updatePageBreadcrumbImage(page?.breadcrumb_bg || ''))                // ← ADD
            dispatch(updatePageBreadcrumbVideo(page?.breadcrumb_video || ''))                // ← ADD
            dispatch(updatePageMetaTitle(page?.meta_title))
            dispatch(updatePageMetaDescription(page?.meta_description))
            dispatch(updatePageMetaTags(page?.meta_tags))
            dispatch(updatePageMetaImage(page?.meta_image))
        }
    }, [page])

    return (
        <FrontendLayout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={ page?.meta_description } />

                <meta itemProp="name" content={ page?.meta_title } />
                <meta itemProp="description" content={ page?.meta_description } />
                <meta itemProp="image" content={page?.meta_image_url} />

                <meta property="og:url" content={window.location.href} />
                <meta property="og:title" content={ page?.meta_title } />
                <meta property="og:description" content={ page?.meta_description } />
                <meta property="og:image" content={page?.meta_image_url} />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={ page?.meta_title } />
                <meta name="twitter:description" content={ page?.meta_description } />
                <meta name="twitter:image" content={page?.meta_image_url} />
            </Head>

            {/* ← UPDATED: Use dynamic breadcrumb media */}
            {is_show_breadcrumb && (
                <PageHeading
                    data={pageHeaderData}
                    bgSrc={breadcrumbMedia.bgSrc}
                    bgVideo={breadcrumbMedia.bgVideo}
                />
            )}

            {description && (
                <>
                    <Spacing lg={80} md={40} />
                    <div className="container">
                        <div className="row">
                            <div className="col-xl-12">
                                <div className="tg-page-content arino-page-content">
                                    <div className="tp-page-post">
                                        <p dangerouslySetInnerHTML={{__html: description}}></p>
                                    </div>{" "}
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {sections.map((section, index) => {
                const SectionComponent = sectionComponents[section.id];
                return (
                    <React.Fragment key={index}>
                        <Spacing lg={section.spacing?.top?.lg ?? 0} md={section.spacing?.top?.md ?? 0} />
                        <SectionComponent sections_data={sections_data}/>
                        <Spacing lg={section.spacing?.bottom?.lg ?? 0} md={section.spacing?.bottom?.md ?? 0} />
                    </React.Fragment>
                );
            })}
        </FrontendLayout>
    );
}
