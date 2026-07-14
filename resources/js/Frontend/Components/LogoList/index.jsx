import React, { useState, useEffect } from 'react'
import Div from '../Div'
import './LogoListStyle.css'

export default function LogoList({ partner_data }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const logos = partner_data.logos;


  useEffect(() => {
    const slideInterval = setInterval(() => {
      if (logos?.length >= 8) {
        nextSlide();
      }
    }, 3000);

    return () => clearInterval(slideInterval); // Cleanup on component unmount
  }, [currentIndex]);

  if (logos?.length === 0) {
    return null;
  }

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? logos.length - 1 : prevIndex - 1
    );
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === logos.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Div className="carousel-container">
      <div className="carousel-slide" style={{ transform: `translateX(-${(currentIndex / logos.length) * 100}%)` }}>
        {logos.map((image, index) => (
          <img key={index} src={image} alt={`Slide ${index + 1}`} className="carousel-image" />
        ))}
      </div>

      {/* Navigation Buttons */}
      <button onClick={prevSlide} className="carousel-prev-btn">{"<"}</button>
      <button onClick={nextSlide} className="carousel-next-btn">{">"}</button>

    </Div>
  )
}
