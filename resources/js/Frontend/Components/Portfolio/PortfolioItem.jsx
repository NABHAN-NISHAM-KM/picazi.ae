import React, { useState } from 'react';
import Div from '../Div';
import NavigationLink from "@/Components/NavigationLink";
import { Icon } from '@iconify/react';
import normalizeMediaUrl from "@/utils/normalizeMediaUrl";

export default function PortfolioItem({
  href,
  src,
  secondarySrc,
  tertiarySrc,
  title,
  subtitle,
  category,
  index = 0
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Handle missing or invalid image URLs
  const handleImageError = () => {
    setImageLoaded(true); // Still set as loaded to remove placeholder
  };

  const primaryImage = normalizeMediaUrl(src || secondarySrc || tertiarySrc) || '/placeholder-image.jpg';
  const secondImage = normalizeMediaUrl(secondarySrc || tertiarySrc || primaryImage) || primaryImage;
  const thirdImage = normalizeMediaUrl(tertiarySrc || secondarySrc || primaryImage) || primaryImage;

  return (
    <NavigationLink
      href={href}
      className="cs-portfolio_card_fixed"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <>
        {/* Portfolio Container */}
        <Div className="cs-portfolio_container_fixed">

          {/* Multi-Image Grid */}
          <Div className="cs-portfolio_images_container">

            {/* Main Large Image */}
            <Div className="cs-main_image_container">
              {!imageLoaded && (
                <Div className="cs-image_placeholder">
                  <Div className="cs-loading_dots"></Div>
                </Div>
              )}

              <img
                src={primaryImage}
                alt={title}
                className={`cs-main_portfolio_image ${imageLoaded ? 'cs-loaded' : ''}`}
                onLoad={() => setImageLoaded(true)}
                onError={handleImageError}
              />

              {/* Hover Overlay */}
              <Div className={`cs-image_overlay ${isHovered ? 'cs-show' : ''}`}>
                <Div className="cs-overlay_button">
                  <Icon icon="material-symbols:arrow-outward" />
                </Div>
              </Div>
            </Div>

            {/* Small Images Grid */}
            <Div className="cs-small_images_grid">
              <Div className="cs-small_image">
                <img
                  src={secondImage}
                  alt={`${title} variant`}
                  onError={(e) => e.target.style.display = 'none'}
                />
              </Div>
              <Div className="cs-small_image">
                <img
                  src={thirdImage}
                  alt={`${title} detail`}
                  onError={(e) => e.target.style.display = 'none'}
                />
              </Div>
            </Div>
          </Div>

          {/* Content Area */}
          <Div className="cs-portfolio_info_area">
            <Div className="cs-content_top">
              {category && (
                <span className="cs-category_label">{category}</span>
              )}
            </Div>

            <h3 className="cs-portfolio_main_title">{title || 'Untitled Project'}</h3>

            <Div className="cs-content_bottom">
              {subtitle && (
                <span className="cs-portfolio_sub_text">{subtitle}</span>
              )}

              <Div className="cs-arrow_container">
                <Icon icon="material-symbols:arrow-outward" />
              </Div>
            </Div>
          </Div>
        </Div>
      </>
    </NavigationLink>
  );
}
