import React, { useState } from "react";
import Div from "../Div";
// import { Link } from "@inertiajs/react";
// import Spacing from "@/Frontend/Components/Spacing";
import SectionHeading from "@/Frontend/Components/SectionHeading";
import Slider from "react-slick";
import { Icon } from '@iconify/react';
import NavigationLink from "@/Components/NavigationLink";

export default function Service2({ service_data, portfolio_data }) {
    const services = service_data.services;
    const portfolios = portfolio_data.portfolios;
    const [active, setActive] = useState(0);
    const handelActive = (index) => {
        setActive(index);
    };

    const variant = "cs-style1 cs-type2 cs-size3";

    const SlickArrowLeft = ({ currentSlide, slideCount, ...props }) => (
        <div
            {...props}
            className={
                'slick-prev slick-arrow' + (currentSlide === 0 ? ' slick-disabled' : '')
            }
            aria-hidden="true"
            aria-disabled={currentSlide === 0 ? true : false}
        >
            <Icon icon="bi:arrow-left" />
        </div>
    );
    const SlickArrowRight = ({ currentSlide, slideCount, ...props }) => (
        <div
            {...props}
            className={
                'slick-next slick-arrow' +
                (currentSlide === slideCount - 1 ? ' slick-disabled' : '')
            }
            aria-hidden="true"
            aria-disabled={currentSlide === slideCount - 1 ? true : false}
        >
            <Icon icon="bi:arrow-right" />
        </div>
    );

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        prevArrow: <SlickArrowLeft />,
        nextArrow: <SlickArrowRight />,
        responsive: [
            {
                breakpoint: 1200,
                settings: {
                    dots: true,
                    arrows: true,
                    slidesToShow: 3,
                },
            },
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 2,
                    dots: true,
                    arrows: false,
                },
            },
            {
                breakpoint: 500,
                settings: {
                    slidesToShow: 1,
                    dots: true,
                    arrows: false,
                },
            },
        ],
    };

    return (
        <>
            <Div className="container">
                <div style={{ marginBottom: '35px' }}>
                    <SectionHeading
                        title="Our Featured Projects"
                        subtitle="Latest Projects"
                        variant="cs-style1 text-center"
                    />
                    <Slider {...settings} className="cs-slider cs-style3 cs-gap-24">
                        {portfolios.map((item, index) => (
                            <Div key={index}>
                                <NavigationLink
                                    href={item.action_url}
                                    className={`cs-portfolio cs-bg ${variant ? variant : 'cs-style1'}`}
                                >
                                    <>
                                        <Div className="cs-portfolio_hover" />
                                        <Div
                                            className="cs-portfolio_bg cs-bg"
                                            style={{ backgroundImage: `url("${item.thumbnail_image}")` }}
                                        />
                                        <Div className="cs-portfolio_info">
                                            <Div className="cs-portfolio_info_bg cs-accent_bg" />
                                            <h2 className="cs-portfolio_title">{item.title}</h2>
                                            <Div className="cs-portfolio_subtitle">{"See Details"}</Div>
                                        </Div>
                                    </>
                                </NavigationLink>
                            </Div>
                        ))}
                    </Slider>
                </div>
                {/* <SectionHeading
                    title={service_data.title}
                    subtitle={service_data.sub_title}
                    variant="cs-style1 text-center"
                /> */}
                {/* <Spacing lg="70" md="45" /> */}
                {/* <Div className="cs-iconbox_3_list">
                    {services.map((item, index) => (
                        <Div
                            className={`cs-hover_tab ${active === index ? "active" : ""
                                }`}
                            key={index}
                            onMouseEnter={() => handelActive(index)}
                        >
                            <Link
                                href={item.action_url}
                                className="cs-iconbox cs-style3"
                            >
                                <>
                                    <Div className="cs-image_layer cs-style1 cs-size_md">
                                        <Div className="cs-image_layer_in">
                                            <img
                                                src={item.thumbnail_image}
                                                alt="Thumb"
                                                className="w-100 cs-radius_15"
                                            />
                                        </Div>
                                    </Div>
                                    <span className="cs-iconbox_icon cs-center">
                                        <svg
                                            width={30}
                                            height={29}
                                            viewBox="0 0 30 29"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M29.3803 3.05172C29.4089 1.94752 28.537 1.02921 27.4328 1.00062L9.43879 0.534749C8.33459 0.506159 7.41628 1.37811 7.38769 2.48231C7.35911 3.58651 8.23106 4.50482 9.33526 4.53341L25.3299 4.94752L24.9158 20.9422C24.8872 22.0464 25.7592 22.9647 26.8634 22.9933C27.9676 23.0218 28.8859 22.1499 28.9144 21.0457L29.3803 3.05172ZM3.37714 28.5502L28.7581 4.4503L26.0039 1.54961L0.622863 25.6495L3.37714 28.5502Z"
                                                fill="currentColor"
                                            />
                                        </svg>
                                    </span>
                                    <Div className="cs-iconbox_in">
                                        <h2 className="cs-iconbox_title">
                                            {item.title}
                                        </h2>
                                        <Div className="cs-iconbox_subtitle">
                                            {item.description}
                                        </Div>
                                    </Div>
                                </>
                            </Link>
                        </Div>
                    ))}
                </Div> */}
            </Div>
        </>
    );
}
