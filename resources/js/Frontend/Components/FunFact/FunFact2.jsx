import React, { useState, useEffect } from 'react'
import Div from '../Div'

export default function FunFact2({ funFact_data, bgUrl }) {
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

  return (
    <Div className="cs-funfact_wrap_2 cs-no_shadow" style={{ padding: "12px", marginTop: "15px" }}>
      {bgUrl && <div className="cs-funfact_shape" style={{ backgroundImage: `url(/static/funfact_shape_bg.svg)` }}></div>}
      <Div className="cs-funfacts" style={{ display: 'flex', flexWrap: 'nowrap', gridGap: 'unset' }}>
        {funFact_data.fun_facts.map((item, index) => (
          <Div key={index}>
            <Div className="cs-funfact cs-style2">
              <Div className="cs-funfact_number cs-primary_font cs-semi_bold cs-primary_color" style={{ fontSize: isMobileView ? '20px' : '' }}><span className="odometer" />{item.value}<span className="cs-plus">+</span></Div>
              <h3 className="cs-funfact_title" style={{ fontSize: isMobileView ? '14px' : '' }}>{item.title}</h3>
            </Div>
          </Div>
        ))}
      </Div>
    </Div>
  )
}
