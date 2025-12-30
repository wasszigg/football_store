import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function KitCard({ kit }) {
  const { addToCart } = useCart();
  const [favorite, setFavorite] = useState(false);
  const [size, setSize] = useState("M");
  const [showDetails, setShowDetails] = useState(false);
  const [imgError, setImgError] = useState(false);

  const handleAddToCart = () => {
    if (!kit || !kit.name) {
      console.error("Invalid kit data");
      return;
    }
    
    addToCart(kit, size);
    alert(`✅ Added ${kit.name} to cart!`);
  };

  if (!kit) {
    return (
      <div style={{
        background: "white",
        borderRadius: "15px",
        padding: "20px",
        textAlign: "center",
        color: "#666"
      }}>
        Loading kit...
      </div>
    );
  }

  // Fallback gradient if image fails to load
  const fallbackBackground = kit.gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)";

  return (
    <div style={{
      background: "white",
      borderRadius: "20px",
      overflow: "hidden",
      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
      transition: "all 0.4s",
      height: "100%",
      display: "flex",
      flexDirection: "column"
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = "translateY(-10px)";
      e.currentTarget.style.boxShadow = "0 15px 40px rgba(0,0,0,0.2)";
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = "translateY(0)";
      e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.12)";
    }}
    >
      {/* Favorite button */}
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setFavorite(!favorite);
        }}
        style={{
          position: "absolute",
          top: "15px",
          right: "15px",
          background: favorite ? "linear-gradient(45deg, #ff4d4d, #ff9966)" : "rgba(255,255,255,0.9)",
          border: "none",
          borderRadius: "50%",
          width: "45px",
          height: "45px",
          fontSize: "22px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: favorite ? "white" : "#ff4d4d",
          boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
          zIndex: 10
        }}
      >
        {favorite ? "❤️" : "🤍"}
      </button>

      {/* Kit Image or Color Header */}
      <div 
        onClick={() => setShowDetails(!showDetails)}
        style={{ 
          cursor: "pointer",
          textAlign: "center",
          minHeight: "280px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          position: "relative",
          overflow: "hidden",
          background: imgError ? fallbackBackground : "transparent"
        }}
      >
        {kit.img && !imgError ? (
          <img 
            src={kit.img}
            alt={kit.name}
            onError={() => setImgError(true)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              position: "absolute",
              top: 0,
              left: 0
            }}
          />
        ) : (
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: fallbackBackground,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column"
          }}>
            {/* Kit Badge */}
            <div style={{
              fontSize: "60px",
              marginBottom: "15px",
              textShadow: "0 4px 15px rgba(0,0,0,0.3)"
            }}>
              {kit.badge || "⚽"}
            </div>
            
            {/* Team Name */}
            <h3 style={{ 
              margin: "0",
              fontSize: "24px",
              fontWeight: "bold",
              textShadow: "0 2px 8px rgba(0,0,0,0.3)"
            }}>
              {kit.team || "Football Kit"}
            </h3>
          </div>
        )}
        
        {/* Overlay with team info */}
        <div style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)",
          padding: "20px",
          textAlign: "left",
          zIndex: 2
        }}>
          <h3 style={{ 
            margin: "0 0 5px 0", 
            fontSize: "20px",
            fontWeight: "bold",
            color: "white"
          }}>
            {kit.team}
          </h3>
          <div style={{ 
            background: "rgba(255,255,255,0.2)", 
            color: "white",
            padding: "5px 12px",
            borderRadius: "15px",
            fontSize: "14px",
            display: "inline-block"
          }}>
            ${kit.price}
          </div>
        </div>
        
        {/* Click indicator */}
        <div style={{
          position: "absolute",
          top: "15px",
          left: "15px",
          background: "rgba(0,0,0,0.5)",
          color: "white",
          padding: "5px 12px",
          borderRadius: "15px",
          fontSize: "12px",
          zIndex: 2
        }}>
          {showDetails ? "▲ Hide" : "▼ Details"}
        </div>
      </div>
      
      {/* Kit Details Section */}
      <div style={{ 
        padding: "20px", 
        flex: "1",
        display: "flex",
        flexDirection: "column"
      }}>
        <h4 style={{ 
          margin: "0 0 10px 0", 
          fontSize: "18px",
          color: "#333",
          fontWeight: 700
        }}>
          {kit.name || "Football Kit"}
        </h4>
        
        <p style={{ 
          color: "#666", 
          fontSize: "14px", 
          margin: "0 0 15px 0",
          lineHeight: "1.5",
          flex: "1"
        }}>
          {kit.desc || "Premium football kit"}
        </p>
        
        {/* Extended Details */}
        {showDetails && (
          <div style={{
            marginBottom: "15px",
            padding: "15px",
            background: "#f8f9fa",
            borderRadius: "10px",
            fontSize: "13px"
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "10px" }}>
              <div><strong>Material:</strong><br/>{kit.material}</div>
              <div><strong>Fit:</strong><br/>{kit.fit}</div>
              <div><strong>Tech:</strong><br/>{kit.technology}</div>
              <div><strong>Special:</strong><br/>{kit.special}</div>
            </div>
            <div>
              <strong>Features:</strong>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "5px", marginTop: "5px" }}>
                {kit.features && kit.features.map((feature, index) => (
                  <span key={index} style={{
                    background: "#e9ecef",
                    padding: "3px 8px",
                    borderRadius: "10px",
                    fontSize: "11px"
                  }}>
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
        
        {/* Size and Add to Cart */}
        <div style={{ 
          marginTop: "auto",
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          gap: "15px"
        }}>
          <div>
            <div style={{ 
              fontSize: "28px", 
              fontWeight: "bold",
              color: "#e63946"
            }}>
              ${kit.price || 0}
            </div>
            <div style={{ fontSize: "12px", color: "#666" }}>
              OFFICIAL KIT
            </div>
          </div>
          
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <select 
              value={size} 
              onChange={(e) => setSize(e.target.value)}
              style={{
                padding: "10px",
                border: "2px solid #ddd",
                borderRadius: "8px",
                fontSize: "14px",
                backgroundColor: "white",
                cursor: "pointer",
                minWidth: "100px"
              }}
            >
              <option value="S">Size S</option>
              <option value="M">Size M</option>
              <option value="L">Size L</option>
              <option value="XL">Size XL</option>
            </select>
            
            <button 
              onClick={handleAddToCart}
              style={{
                background: "linear-gradient(45deg, #007bff, #0056b3)",
                color: "white",
                border: "none",
                padding: "12px 20px",
                borderRadius: "8px",
                fontSize: "14px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s"
              }}
              onMouseOver={e => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 5px 15px rgba(0,123,255,0.4)";
              }}
              onMouseOut={e => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              🛒 Add to Cart
            </button>
          </div>
        </div>
        
        {/* Quick Info */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "15px",
          fontSize: "12px",
          color: "#666",
          paddingTop: "15px",
          borderTop: "1px solid #eee"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span>🧵</span>
            <span>{kit.material?.split(' ')[0] || "Premium"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
            <span>👕</span>
            <span>{kit.fit}</span>
          </div>
          <div style={{ display: "-flex", alignItems: "center", gap: "5px" }}>
            <span>⚡</span>
            <span>{kit.technology?.split(' ')[0] || "Tech"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}