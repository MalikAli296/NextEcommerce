import './product-detail.css';
import LikeButton from '@/app/ui/LikeButton';

export default async function Product({ params }) {
  const { id } = await params; 
  const product = await getProduct(id);

  const { title, description, price, thumbnail, brand, rating } = product;

  return (
    <div className="product-page-container">
      <div className="product-card-detail">
        
        {/* === Left Side: Image Gallery/Main Image === */}
        <div className="product-image-section">
          {/* Main Image */}
          <img 
            src={thumbnail} 
            alt={title} 
            className="product-main-image"
          />
        </div>
        
        {/* === Right Side: Details and Actions === */}
        <div className="product-details-section">
          
          {/* Brand & Rating */}
          <p className="product-brand-tag">{brand}</p>
          <h1 className="product-title">{title}</h1>
          
          {/* Price & Rating */}
          <div className="product-price-rating-bar">
            <span className="price-tag">${price.toFixed(2)}</span>
            <span className="rating-tag">
              ⭐ {rating} / 5
            </span>
          </div>

          <hr className="divider" />
          
          {/* Description */}
          <h3 className="section-heading">About This Product</h3>
          <p className="product-description">{description}</p>
          
          {/* Action Button */}
          <button className="add-to-cart-button">
            Buy Now
          </button>

          <LikeButton likes={0} />
        </div>
      </div>
    </div>
  );
}

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  
  if (!res.ok) {
    console.error(`Fetch failed for ID ${id}. Status: ${res.status}`);
    throw new Error("Failed to fetch product data.");
  }
  
  return res.json();
}