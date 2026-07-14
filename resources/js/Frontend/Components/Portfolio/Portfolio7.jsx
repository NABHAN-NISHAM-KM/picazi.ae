import Div from "@/Frontend/Components/Div";
import SectionHeading from "@/Frontend/Components/SectionHeading";
import Spacing from "@/Frontend/Components/Spacing";
import { Icon } from '@iconify/react';
import { useState, useEffect, useRef } from "react";
import PortfolioItem from "@/Frontend/Components/Portfolio/PortfolioItem";

export default function Portfolio7({ portfolio, activeCategory: propActiveCategory }){
    const [activeCategory, setActiveCategory] = useState(propActiveCategory || "all");
    const [itemShow, setItemShow] = useState(12);
    const [isSticky, setIsSticky] = useState(false);
    const categoriesRef = useRef(null);
    const portfolios = portfolio?.portfolios || [];

    // Extract categories dynamically
    const extractCategories = () => {
        if (!portfolios || !Array.isArray(portfolios)) {
            return [];
        }

        const categoryMap = new Map();

        portfolios.forEach((item) => {
            const categoryValue = item.category || item.category_name || item.type;

            if (categoryValue) {
                const cleanCategory = categoryValue.trim();
                const categoryKey = cleanCategory.toLowerCase().replace(/[^a-z0-9]/g, '');

                if (!categoryMap.has(categoryKey)) {
                    categoryMap.set(categoryKey, {
                        title: cleanCategory,
                        key: categoryKey
                    });
                }
            }
        });

        return Array.from(categoryMap.values());
    };

    const categories = extractCategories();

    // Handle scroll for sticky pill behavior
    useEffect(() => {
        const handleScroll = () => {
            if (categoriesRef.current) {
                const categoriesRect = categoriesRef.current.getBoundingClientRect();
                const categoriesTop = categoriesRect.top + window.scrollY;
                const scrollTop = window.scrollY;

                if (scrollTop > categoriesTop - 20) {
                    setIsSticky(true);
                } else {
                    setIsSticky(false);
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Filter portfolios based on active category
    const filteredPortfolios = activeCategory === "all"
        ? portfolios
        : portfolios.filter(item => {
            const categoryValue = item.category || item.category_name || item.type;
            if (!categoryValue) return false;
            const itemCategoryKey = categoryValue.toLowerCase().replace(/[^a-z0-9]/g, '');
            return itemCategoryKey === activeCategory;
        });

    const handleCategoryChange = (category) => {
        setActiveCategory(category);
    };

    // Dark Theme Category Button Component
    const CategoryButton = ({ category, isActive, onClick, children, isSticky = false }) => (
        <button
            style={{
                background: isActive ? '#ffffff' : 'transparent',
                border: isActive ? 'none' : '1px solid rgba(255, 255, 255, 0.15)',
                color: isActive ? '#000000' : '#ffffff',
                padding: isSticky ? '0.7rem 1.4rem' : '0.8rem 1.6rem',
                borderRadius: '25px',
                cursor: 'pointer',
                fontWeight: isActive ? '600' : '500',
                fontSize: isSticky ? '0.875rem' : '0.9rem',
                whiteSpace: 'nowrap',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                overflow: 'hidden'
            }}
            onClick={() => onClick(category)}
            onMouseEnter={(e) => {
                if (!isActive) {
                    e.target.style.background = 'rgba(255, 255, 255, 0.08)';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.3)';
                    e.target.style.transform = 'translateY(-1px)';
                }
            }}
            onMouseLeave={(e) => {
                if (!isActive) {
                    e.target.style.background = 'transparent';
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.15)';
                    e.target.style.transform = 'translateY(0)';
                }
            }}
        >
            {children}
        </button>
    );

    return(
        <>

            {/* Categories Filter Bar - DARK THEME WITH MINIMAL SPACING */}
            <div
                ref={categoriesRef}
                style={{
                    background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
                    padding: '0rem 0',
                    position: 'relative',
                    zIndex: 100
                }}
            >
                <Div className="container">
                    <div style={{
                        display: 'flex',
                        justifyContent: 'center',
                        margin: '0 auto',
                        width: '100%'
                    }}>
                        <div style={{
                            background: 'linear-gradient(135deg, #000000ff 0%, #000000ff 50%, #000000ff 100%)',
                            borderRadius: '50px',
                            padding: '1.2rem 1.8rem',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '0.8rem',
                            flexWrap: 'wrap',
                            maxWidth: '800px',
                            boxShadow: `
                                0 20px 60px rgba(0, 0, 0, 0.6),
                                0 0 0 1px rgba(255, 255, 255, 0.05),
                                inset 0 1px 0 rgba(255, 255, 255, 0.05)
                            `,
                            border: '1px solid rgba(255, 255, 255, 0.05)'
                        }}>
                            {/* Show All Button */}
                            <CategoryButton
                                category="all"
                                isActive={activeCategory === "all"}
                                onClick={handleCategoryChange}
                            >
                                Show All
                            </CategoryButton>

                            {/* Dynamic Category Buttons */}
                            {categories.length > 0 ? (
                                categories.map((category, index) => (
                                    <CategoryButton
                                        key={`category-${index}`}
                                        category={category.key}
                                        isActive={activeCategory === category.key}
                                        onClick={handleCategoryChange}
                                    >
                                        {category.title}
                                    </CategoryButton>
                                ))
                            ) : (
                                // Static fallback categories
                                <>
                                    <CategoryButton
                                        category="events"
                                        isActive={activeCategory === "events"}
                                        onClick={handleCategoryChange}
                                    >
                                        Events
                                    </CategoryButton>
                                    <CategoryButton
                                        category="shoot"
                                        isActive={activeCategory === "shoot"}
                                        onClick={handleCategoryChange}
                                    >
                                        Shoot
                                    </CategoryButton>
                                    <CategoryButton
                                        category="photography"
                                        isActive={activeCategory === "photography"}
                                        onClick={handleCategoryChange}
                                    >
                                        Photography
                                    </CategoryButton>
                                </>
                            )}
                        </div>
                    </div>
                </Div>
            </div>

            {/* Portfolio Grid Section - FULL DARK THEME */}
            <Div style={{
                background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0a0a0a 100%)',
                minHeight: '100vh',
                padding: '3rem 0'
            }}>
                <Div className="container">
                    {/* Portfolio Grid - Exactly 3 Per Row */}
                    <Div className="cs-portfolio_grid_3x3">
                        {filteredPortfolios.slice(0, itemShow).map((item, index) => (
                            <Div key={`portfolio-item-${index}`} className="cs-portfolio_grid_item">
                                <PortfolioItem
                                    title={item.title || item.name || 'Untitled Project'}
                                    subtitle={item.action_text || item.subtitle || item.description}
                                    href={item.action_url || item.url || '#'}
                                    src={item.thumbnail_image || item.featured_image || item.image}
                                    secondarySrc={item.thumbnail_image_2}
                                    tertiarySrc={item.thumbnail_image_3}
                                    category={item.category || item.category_name || item.type}
                                    index={index}
                                />
                            </Div>
                        ))}
                    </Div>

                    {/* Show message if no portfolios found */}
                    {filteredPortfolios.length === 0 && portfolios.length > 0 && (
                        <div style={{
                            textAlign: 'center',
                            padding: '4rem 0',
                            color: '#666'
                        }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: '#999' }}>No projects found</h3>
                            <p style={{ color: '#666' }}>No portfolios match the selected category.</p>
                        </div>
                    )}

                    {/* Load More Button */}
                    {filteredPortfolios.length > itemShow && (
                        <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                            <button
                                onClick={() => setItemShow(itemShow + 6)}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    padding: '1rem 2.5rem',
                                    background: 'transparent',
                                    border: '2px solid #ffffff',
                                    color: '#ffffff',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    fontWeight: '500',
                                    transition: 'all 0.3s ease',
                                    fontSize: '1rem'
                                }}
                                onMouseEnter={(e) => {
                                    e.target.style.background = '#ffffff';
                                    e.target.style.color = '#000000';
                                    e.target.style.transform = 'translateY(-2px)';
                                    e.target.style.boxShadow = '0 8px 25px rgba(255, 255, 255, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.target.style.background = 'transparent';
                                    e.target.style.color = '#ffffff';
                                    e.target.style.transform = 'translateY(0)';
                                    e.target.style.boxShadow = 'none';
                                }}
                            >
                                <span>Load More</span>
                                <Icon icon="bi:arrow-right" />
                            </button>
                        </div>
                    )}
                </Div>
            </Div>

            {/* Enhanced Sticky Categories Pill - Pure Black Design */}
            <div
                style={{
                    position: 'fixed',
                    top: '90px',
                    left: '50%',
                    transform: `translateX(-50%) ${isSticky ? 'translateY(0)' : 'translateY(-150px)'}`,
                    zIndex: 1000,
                    transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                    opacity: isSticky ? 1 : 0,
                    pointerEvents: isSticky ? 'auto' : 'none'
                }}
            >
                <div style={{
                    background: 'linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)',
                    borderRadius: '50px',
                    padding: '1rem 1.5rem',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '0.6rem',
                    flexWrap: 'wrap',
                    maxWidth: '700px',
                    boxShadow: `
                        0 25px 50px rgba(0, 0, 0, 0.9),
                        0 0 0 1px rgba(255, 255, 255, 0.1),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1)
                    `,
                    backdropFilter: 'blur(20px)',
                    border: '1px solid rgba(255, 255, 255, 0.08)'
                }}>
                    {/* Sticky Show All Button */}
                    <CategoryButton
                        category="all"
                        isActive={activeCategory === "all"}
                        onClick={handleCategoryChange}
                        isSticky={true}
                    >
                        Show All
                    </CategoryButton>

                    {/* Sticky Dynamic Category Buttons */}
                    {categories.map((category, index) => (
                        <CategoryButton
                            key={`sticky-category-${index}`}
                            category={category.key}
                            isActive={activeCategory === category.key}
                            onClick={handleCategoryChange}
                            isSticky={true}
                        >
                            {category.title}
                        </CategoryButton>
                    ))}
                </div>
            </div>
        </>
    );
}
