import Link from 'next/link';
import './products.css';

// Assume this component is in 'app/products/page.js'
export default async function Products() {
    // Fetch all products(194) (limit=200)
    const res = await fetch(`https://dummyjson.com/products?limit=200`);
    
    if (!res.ok) {
        throw new Error('Failed to fetch product data');
    }
    
    const data = await res.json();
    const products = data.products;

    return (
        <div className="container"> 
            <h1 className="title">Our Awesome Products</h1>
            <p className="subtitle">Explore {products.length} items from our collection.</p>
            
            {/* Grid container for a better layout */}
            <div className="product-grid"> 
                {
                    products.map((product) => (
                        // Use the Link component to wrap the entire card for a larger clickable area
                        <Link key={product.id} href={`/products/${product.id}`} className="product-card">
                            
                            {/* Product Image */}
                            <img 
                                src={product.thumbnail} 
                                alt={product.title} 
                                className="product-image" 
                                loading="lazy" 
                            />
                            
                            {/* Card Body */}
                            <div className="product-info">
                                <h2 className="product-title">{product.title}</h2>
                                <p className="product-price">${product.price.toFixed(2)}</p>
                                <p className="product-description">{product.description.substring(0, 50)}...</p> 
                            </div>
                        </Link>
                    ))
                }
            </div>
        </div>
    );
}