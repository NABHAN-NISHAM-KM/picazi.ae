import React, { useState, useEffect } from 'react';
import Div from '../Div';
import FrontModal from "@/Frontend/Components/Modal/FrontModal";
import { Icon } from "@iconify/react";
import { useForm } from "@inertiajs/react";
import Newsletter from '../Widget/Newsletter'
// import VerticalLinks from '../VerticalLinks';

export default function Hero({
  scrollDownId, data
}) {

  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const { setData, errors, post, reset, processing } = useForm({
    name: "",
    email: "",
    project_type: "",
    mobile_number: "",
    message: ""
  })

  const handleSubmit = (e) => {
    e.preventDefault();
    post(route('contact'), {
      preserveScroll: true,
      onSuccess: () => {
        reset()
      }
    })
  }

  return (
    <Div
      className="cs-hero cs-style1 cs-bg cs-fixed_bg cs-shape_wrap_1"
      style={{ backgroundImage: `url(${data.background_image_url})` }}
    >
      <Div className="cs-shape_1" />
      <Div className="cs-shape_1" />
      <Div className="cs-shape_1" />
      <Div className="container">
        <Div className="cs-hero_text">
          <h1 className="cs-hero_title">{data.title}</h1>
          <Div className="cs-hero_info">
            <Div>
              {/* <Button btnLink={data.action_url} btnText={data.action_text} onClick={() => setIsModalOpen(true)} /> */}
              <button style={{ background: 'transparent', border: 'none', color: '#fff', fontSize: 'larger' }} onClick={() => setIsModalOpen(true)}>
                <span>Get a Quote</span>
                <Icon icon="bi:arrow-right" />
              </button>
            </Div>
            <Div>
              <Div className="cs-hero_subtitle">{data.sub_title}</Div>
            </Div>
          </Div>
        </Div>
      </Div>
      {/* <VerticalLinks data={data.social_links.links} title={data.social_links.title} /> */}
      <a href={scrollDownId} className="cs-down_btn">
        .
      </a>

      <FrontModal
        isModal={isModalOpen}
        dismissButtonTitle="Close"
        title="Get In Touch"
        closeModal={() => setIsModalOpen(false)}
        isMobile={isMobileView}
      >
        {/* <Newsletter
          placeholder='example@gmail.com'
        /> */}
        <form onSubmit={handleSubmit}>
          <label className="cs-primary_color" style={{ marginBottom: '0' }}>Full Name*</label>
          <input onChange={(e) => setData('name', e.target.value)} type="text" className="cs-form_field" style={{ marginBottom: '5px' }} />
          {errors.name && <span className="text-danger">{errors.name}</span>}
          <label className="cs-primary_color" style={{ marginBottom: '0' }}>Mobile*</label>
          <input type="text" onChange={(e) => setData('mobile_number', e.target.value)} className="cs-form_field" style={{ marginBottom: '5px' }} />
          {errors.mobile_number && <span className="text-danger">{errors.mobile_number}</span>}
          <label className="cs-primary_color" style={{ marginBottom: '0' }}>Email*</label>
          <input onChange={(e) => setData('email', e.target.value)} type="text" className="cs-form_field" style={{ marginBottom: '5px' }} />
          {errors.email && <span className="text-danger">{errors.email}</span>}
          <button disabled={processing} className="cs-btn cs-style1">
            <span>Submit</span>
          </button>
        </form>
      </FrontModal>
    </Div>
  );
}
