import React, { useState, useEffect } from 'react'
import Div from '../Div'
import ContactInfoWidget from '../Widget/ContactInfoWidget'
import MenuWidget from '../Widget/MenuWidget'
import Newsletter from '../Widget/Newsletter'
import SocialWidget from '../Widget/SocialWidget'
import TextWidget from '../Widget/TextWidget'
import organizeMenusIntoHierarchy from "@/utils/organizeMenusIntoHierarchy";
import { useSelector } from "react-redux";
export default function Footer({ copyrightText, logoSrc, logoAlt, text }) {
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
  const services_menu = window.menus ? organizeMenusIntoHierarchy(window.menus.services_menu) : [];
  const footer_menu = window.menus ? organizeMenusIntoHierarchy(window.menus.footer_menu) : [];
  const customize = useSelector((state) => state.customize)


  return (
    <footer className="cs-fooer">
      <Div className="cs-fooer_main">
        <Div className="container">
          <div style={{display: 'flex', flexDirection: isMobileView? 'column' : 'row', gap: '15px'}}>
            <Div className="col-lg-3 col-sm-6" style={{width: isMobileView? '' : '35%'}}>
              <h3>Have a project in mind?</h3>
              <p style={{ fontSize: 'xx-large', fontWeight: 'lighter', fontFamily: 'system-ui' }}>Let's connect!</p>
              <Div className="cs-footer_item">
                <Newsletter
                  placeholder='example@gmail.com'
                />
              </Div>
              {customize.footer.footer_is_show_social_media === "1" && (
                <SocialWidget />
              )}
            </Div>
            <Div className="col-lg-3 col-sm-6" style={{width: isMobileView? '' : '20%'}}>
              <div>
                <h5>Explore</h5>
                <ul style={{ listStyle: 'none', padding: '0' }}>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/'>Home</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/about'>About</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/our-services'>Services</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/our-portfolio'>Work</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/contact'>Contact</a></li>
                </ul>
              </div>
            </Div>
            <Div className="col-lg-3 col-sm-6" style={{width: isMobileView? '' : '25%'}}>
              <div>
                <h5>Services</h5>
                <ul style={{ listStyle: 'none', padding: '0' }}>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/marketing-and-advertising'>Digital Marketing</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/branding-and-identity'>Branding & Identity Design</a></li>
                  {/* <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/creative-design'>Creative Content Creation</a></li> */}
                  {/* <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/social-media-management'>Social Media Management & Strategy</a></li> */}
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/event-planning'>Event PLanning and Execution</a></li>
                  <li style={{ marginBottom: '20px' }}><a href='https://www.picazi.ae/service/media-production'>Media Production</a></li>
                </ul>
              </div>
            </Div>
            <Div className="col-lg-3 col-sm-6" style={{width: isMobileView? '' : '20%'}}>
              <Div className="cs-footer_item">
                <ContactInfoWidget title={customize.footer.contact_us_title} />
              </Div>
            </Div>
          </div>
        </Div>
      </Div>
      <Div className="container">
        <Div className="cs-bottom_footer">
          <Div className="cs-bottom_footer_left">
            <Div className="cs-copyright">{customize.footer.copyright_text}</Div>
          </Div>
          <Div className="cs-bottom_footer_right">
            <MenuWidget menus={footer_menu} variant=' cs-style2' />
          </Div>
        </Div>
      </Div>
    </footer>
  )
}
