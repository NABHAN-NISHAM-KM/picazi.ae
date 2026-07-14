import React, { useState, useEffect } from 'react';
import FunFact from "@/Frontend/Components/FunFact/index.jsx";
import FunFact2 from "@/Frontend/Components/FunFact/FunFact2";
import FunFact3 from "@/Frontend/Components/FunFact/funfact3";
import FunFact4 from "@/Frontend/Components/FunFact/FunFact4";
import Div from "@/Frontend/Components/Div";
import FunFact5 from "@/Frontend/Components/FunFact/FunFact5";
import FunFact6 from "@/Frontend/Components/FunFact/Funfact6";
export default function FunFactSection({ sections_data }) {
    const [isMobileView, setIsMobileView] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            setIsMobileView(window.innerWidth <= 640); // Adjust breakpoint as needed
        };

        // Initial check
        handleResize();

        // Add event listener for resize
        window.addEventListener('resize', handleResize);

        // Cleanup event listener
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    const funFactSection = sections_data.our_fun_fact_section;
    // conditional layout rendering
    let funFactLayout = ''
    if (funFactSection.layout === "1") {
        funFactLayout =
            <Div className="container">
                <FunFact funFact_data={funFactSection} />
            </Div>
    } else if (funFactSection.layout === "2") {
        funFactLayout =
            <>
                {/* Start FunFact Section */}
                <Div className="container">
                    <Div className="cs-funfact_wrap_2 cs-no_shadow" style={{ padding: "12px" }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <span style={{ display: 'flex' }}>
                                <h3>What We</h3>
                                <h3 style={{ paddingLeft: '8px', fontWeight: '100', color: 'gray' }}>Offer</h3>
                            </span>
                            <a href='https://www.picazi.ae/our-services' style={{ cursor: 'pointer', display: isMobileView ? 'none' : '' }}>View all services</a>
                        </div>
                        <Div className="cs-funfacts">
                            <Div className="cs-funfact cs-style2" style={{ display: 'flex', gap: '10px', flexDirection: isMobileView ? 'column' : 'row' }}>
                                <Div className="cs-funfact cs-style2" style={{ padding: '35px', border: '1px solid gray', borderRadius: '10px' }}>
                                    <div className="cs-round_img cs-center" style={{ width: isMobileView ? '15%' : '20%' }}>
                                        <img src="/static/marketing.png" alt="Circle" style={{ borderRadius: '50%' }} />
                                    </div>
                                    <h3 className="cs-funfact_title" style={{ marginTop: '16px' }}>Digital marketing</h3>
                                    <p style={{ marginTop: '16px' }}>Picazi helps you connect with potential customers using digital communication</p>
                                    <a href="https://www.picazi.ae/service/marketing-and-advertising" style={{ textDecoration: 'underline' }}>Read more</a>
                                </Div>
                                <Div className="cs-funfact cs-style2" style={{ padding: '35px', border: '1px solid gray', borderRadius: '10px' }}>
                                    <div className="cs-round_img cs-center" style={{ width: '15%' }}>
                                        <img src="/static/branding.png" alt="Circle" style={{ borderRadius: '50%' }} />
                                    </div>
                                    <h3 className="cs-funfact_title" style={{ marginTop: '16px' }}>Brand Management</h3>
                                    <p style={{ marginTop: '16px' }}>At Picazi, we craft tailored marketing strategies to enhance your brand's value, reputation, and awareness</p>
                                    <a href="https://www.picazi.ae/service/branding-and-identity" style={{ textDecoration: 'underline' }}>Read more</a>
                                </Div>
                                <Div className="cs-funfact cs-style2" style={{ padding: '35px', border: '1px solid gray', borderRadius: '10px' }}>
                                    <div className="cs-round_img cs-center" style={{ width: isMobileView ? '16%' : '18%' }}>
                                        <img src="/static/createcontent.png" alt="Circle" style={{ borderRadius: '50%' }} />
                                    </div>
                                    <h3 className="cs-funfact_title" style={{ marginTop: '16px' }}>Creative Production</h3>
                                    <p style={{ marginTop: '16px' }}>We help you transform your ideas into compelling stories that
                                        engage with the audience</p>
                                    <a href="https://www.picazi.ae/service/creative-design" style={{ textDecoration: 'underline' }}>Read more</a>
                                </Div>
                            </Div>
                        </Div>
                    </Div>
                    <FunFact2 funFact_data={funFactSection} />
                </Div>
            </>
    } else if (funFactSection.layout === "3") {
        funFactLayout =
            <>
                {/* Start FunFact Section */}
                <Div className="container">
                    <FunFact3 funFact_data={funFactSection} />
                </Div>
            </>
    } else if (funFactSection.layout === "4") {
        funFactLayout =
            <>
                {/* Start FunFact Section */}
                <Div className="container">
                    <FunFact4 funFact_data={funFactSection} />
                </Div>
            </>
    } else if (funFactSection.layout === "5") {
        funFactLayout =
            <>
                {/* Start FunFact Section */}
                <Div className="container">
                    <FunFact5 funFact_data={funFactSection} />
                </Div>
            </>
    } else if (funFactSection.layout === "6") {
        funFactLayout =
            <>
                <FunFact6 funFact_data={funFactSection} />
            </>
    }
    return <>{funFactLayout}</>
}

