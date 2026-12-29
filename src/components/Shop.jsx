import React from 'react';

const products = [
    {
        id: 'prod1',
        title: 'Organic Dulhan Cones (Pack of 6)',
        description: 'Premium hand-rolled organic cones filled with double-filtered henna paste, eucalyptus oil, and sugar. Yields deep mahogany stains.',
        price: 450,
        img: 'https://www.premdulhan.com/cdn/shop/files/PD_Henna_Bridal_Cone_Brown_-Lady_with-box-6-01.png?v=1738845574&width=1066'
    },
    {
        id: 'prod2',
        title: 'Bridal Mehndi Practice Book',
        description: 'Step-by-step tracing tutorial book with traditional Rajasthani figures, peacocks, floral borders, and arabic grid guides. Suitable for beginners.',
        price: 350,
        img: 'https://m.media-amazon.com/images/S/aplus-media-library-service-media/b9172895-00e7-4661-84b2-be3561a82c37.__CR0,0,970,600_PT0_SX970_V1___.jpg'
    },
    {
        id: 'prod3',
        title: 'Reusable Acrylic Practice Hand Set',
        description: 'Washable life-like acrylic hand cut-outs for practicing design layouts. Easily wipes clean with water, allowing unlimited reuse.',
        price: 250,
        img: 'https://i.etsystatic.com/47702642/r/il/92fd55/6121198038/il_fullxfull.6121198038_nwio.jpg'
    },
    {
        id: 'prod4',
        title: 'Pure Organic Henna Powder (100g)',
        description: 'Triple-sifted, 100% natural, chemical-free henna leaf powder. Perfect for mixing custom safe pastes at home.',
        price: 290,
        img: 'https://www.thehennaguys.com/cdn/shop/products/pure-henna-usda-certified-organic-28555008704601_1500x.jpg?v=1668451633'
    }
];

export default function Shop({ handleAddToCart }) {
    return (
        <div>
            <section class="section" style={{ paddingBottom: '20px' }}>
                <div class="section-header" style={{ marginBottom: '30px' }}>
                    <h2 class="section-title">Organic Cones & Practice Books</h2>
                    <p class="section-desc">Get access to premium chemical-free cones and design practice booklets used by professional artists. Cash on Delivery available.</p>
                </div>
            </section>

            <div class="section" style={{ paddingTop: 0, minHeight: '60vh' }}>
                <main class="shop-grid">
                    {products.map(product => (
                        <div class="shop-card" key={product.id}>
                            <div class="product-img-wrapper">
                                <img src={product.img} alt={product.title} />
                            </div>
                            <div class="shop-info">
                                <h3>{product.title}</h3>
                                <p class="product-description">{product.description}</p>
                                <div class="product-price-row">
                                    <span class="product-price">₹{product.price}</span>
                                    <button class="add-to-cart-btn" onClick={() => handleAddToCart(product)}>
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </main>
            </div>
        </div>
    );
}
