import React from 'react';

export default function Home({ setCurrentPage, setCeremonyFilter }) {
    const handleCategoryClick = (category) => {
        setCeremonyFilter(category);
        setCurrentPage('booking');
    };

    return (
        <div>
            {/* Hero Section */}
            <section class="hero">
                <span class="hero-subtitle">Professional Doorstep Services</span>
                <h1 class="hero-title">Experience the Magic of Organic Henna Artistry</h1>
                <p class="hero-description">Transform your wedding, engagement, or festive occasions with custom-designed traditional, Arabic, and Rajasthani Mehndi applied by verified experts.</p>
                <div class="cta-group">
                    <button class="btn btn-primary" onClick={() => setCurrentPage('booking')}>Book an Artist</button>
                    <button class="btn btn-secondary" onClick={() => setCurrentPage('gallery')}>Explore Designs</button>
                </div>
            </section>

            {/* Ceremony Categories Section */}
            <section class="section">
                <div class="section-header">
                    <h2 class="section-title">Popular Ceremony Categories</h2>
                    <p class="section-desc">We offer dedicated Mehndi packages customized for every cultural event and celebration.</p>
                </div>
                <div class="categories-grid">
                    <div class="category-card">
                        <div class="category-icon"><i class="fa fa-heart"></i></div>
                        <h3>Bridal Mehndi</h3>
                        <p>Full hands & feet intricate designs filled with traditional Indian, Rajasthani, or Arabic motifs.</p>
                        <button class="category-link" onClick={() => handleCategoryClick('bridal')}>
                            Book Package <i class="fa fa-arrow-right"></i>
                        </button>
                    </div>
                    <div class="category-card">
                        <div class="category-icon"><i class="fa fa-diamond"></i></div>
                        <h3>Engagement</h3>
                        <p>Elegant, moderately detailed designs perfect for brides-to-be and intimate family celebrations.</p>
                        <button class="category-link" onClick={() => handleCategoryClick('engagement')}>
                            Book Package <i class="fa fa-arrow-right"></i>
                        </button>
                    </div>
                    <div class="category-card">
                        <div class="category-icon"><i class="fa fa-child"></i></div>
                        <h3>Baby Shower</h3>
                        <p>Cute, circular mandalas and pregnancy motifs celebrating the sweet moments of motherhood.</p>
                        <button class="category-link" onClick={() => handleCategoryClick('baby_shower')}>
                            Book Package <i class="fa fa-arrow-right"></i>
                        </button>
                    </div>
                    <div class="category-card">
                        <div class="category-icon"><i class="fa fa-calendar-check-o"></i></div>
                        <h3>Festivals & Pujas</h3>
                        <p>Sleek and beautiful layouts for Karwa Chauth, Teej, Diwali, Eid, and family home functions.</p>
                        <button class="category-link" onClick={() => handleCategoryClick('festival')}>
                            Book Package <i class="fa fa-arrow-right"></i>
                        </button>
                    </div>
                </div>
            </section>

            {/* Info Banner */}
            <section class="info-banner">
                <div class="info-item">
                    <div class="info-item-icon"><i class="fa fa-leaf"></i></div>
                    <h3>100% Organic Henna</h3>
                    <p>Guaranteed chemical-free natural paste made from hand-sorted fresh henna leaves to prevent skin rashes.</p>
                </div>
                <div class="info-item">
                    <div class="info-item-icon"><i class="fa fa-certificate"></i></div>
                    <h3>Certified Artists</h3>
                    <p>Our network comprises verified, highly experienced bridal mehndi specialists who work at your convenience.</p>
                </div>
                <div class="info-item">
                    <div class="info-item-icon"><i class="fa fa-home"></i></div>
                    <h3>Doorstep Convenience</h3>
                    <p>Say goodbye to long salon queues. Enjoy premium bridal application in the comfort of your living room.</p>
                </div>
                <div class="info-item">
                    <div class="info-item-icon"><i class="fa fa-money"></i></div>
                    <h3>Cash on Delivery</h3>
                    <p>Complete peace of mind. Pay cash directly to the artist upon application. No digital payments required.</p>
                </div>
            </section>
        </div>
    );
}
