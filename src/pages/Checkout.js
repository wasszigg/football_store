import React, { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Checkout({ goHome }) {
  const { cart, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", address: "", 
    city: "", state: "", postal: "", country: "USA",
    card: "", expiry: "", cvv: "", saveInfo: false
  });
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [activeStep, setActiveStep] = useState(1);

  // Calculate total DIRECTLY - FIXED
  const calculateTotal = () => {
    if (!cart || cart.length === 0) return 0;
    
    const total = cart.reduce((sum, item) => {
      // Ensure price is a number
      const price = parseFloat(item.price) || 0;
      return sum + price;
    }, 0);
    
    return parseFloat(total.toFixed(2));
  };

  const total = calculateTotal();
  const shipping = total > 100 ? 0 : 9.99;
  const tax = parseFloat((total * 0.08).toFixed(2));
  const finalTotal = parseFloat((total + shipping + tax).toFixed(2));

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Save order
    const order = {
      id: `ORD${Date.now()}`,
      items: cart,
      total: finalTotal,
      date: new Date().toISOString(),
      customer: formData.name,
      shipping: {
        address: formData.address,
        city: formData.city,
        country: formData.country
      }
    };
    
    localStorage.setItem("lastOrder", JSON.stringify(order));
    if (formData.saveInfo) {
      localStorage.setItem("userInfo", JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      }));
    }
    
    clearCart();
    setOrderPlaced(true);
  };

  const nextStep = () => {
    if (activeStep < 3) setActiveStep(activeStep + 1);
  };

  const prevStep = () => {
    if (activeStep > 1) setActiveStep(activeStep - 1);
  };

  if (orderPlaced) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #00b09b, #96c93d)",
        padding: "20px"
      }}>
        <div style={{
          background: "white",
          padding: "50px",
          borderRadius: "25px",
          textAlign: "center",
          maxWidth: "600px",
          width: "100%",
          boxShadow: "0 25px 60px rgba(0,0,0,0.3)"
        }}>
          <div style={{ 
            fontSize: "80px", 
            marginBottom: "20px"
          }}>
            🎉
          </div>
          <h1 style={{ 
            color: "#00b09b", 
            marginBottom: "15px",
            fontSize: "42px",
            fontWeight: 800
          }}>
            Order Confirmed!
          </h1>
          <p style={{ 
            fontSize: "18px", 
            color: "#666", 
            marginBottom: "30px",
            lineHeight: "1.6"
          }}>
            Thank you for your purchase! Your order <strong>#{Date.now().toString().slice(-8)}</strong> 
            has been placed successfully.
          </p>
          
          
          
          <p style={{ 
            fontSize: "16px", 
            color: "#666", 
            marginBottom: "30px",
            padding: "15px",
            background: "#f1f8e9",
            borderRadius: "10px"
          }}>
            ✅ You'll receive a confirmation email shortly. 
            Your items will be shipped within 2-3 business days.
          </p>
          
          <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
            <button 
              onClick={goHome}
              style={{
                background: "linear-gradient(45deg, #00b09b, #00cec9)",
                color: "white",
                border: "none",
                padding: "16px 32px",
                borderRadius: "12px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flex: 1
              }}
              onMouseOver={e => {
                e.target.style.transform = "translateY(-3px)";
                e.target.style.boxShadow = "0 10px 25px rgba(0, 176, 155, 0.4)";
              }}
              onMouseOut={e => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "none";
              }}
            >
              🏠 Continue Shopping
            </button>
            
            <button 
              onClick={() => window.print()}
              style={{
                background: "transparent",
                color: "#00b09b",
                border: "2px solid #00b09b",
                padding: "16px 32px",
                borderRadius: "12px",
                fontSize: "18px",
                fontWeight: "bold",
                cursor: "pointer",
                transition: "all 0.3s",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                flex: 1
              }}
              onMouseOver={e => {
                e.target.style.background = "rgba(0, 176, 155, 0.1)";
                e.target.style.transform = "translateY(-3px)";
              }}
              onMouseOut={e => {
                e.target.style.background = "transparent";
                e.target.style.transform = "translateY(0)";
              }}
            >
              🖨️ Print Receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "20px"
      }}>
        <div style={{
          background: "white",
          padding: "50px",
          borderRadius: "20px",
          textAlign: "center",
          maxWidth: "500px",
          width: "100%",
          boxShadow: "0 20px 50px rgba(0,0,0,0.3)"
        }}>
          <div style={{ fontSize: "80px", marginBottom: "20px" }}>🛒</div>
          <h1 style={{ color: "#333", marginBottom: "15px" }}>Your cart is empty</h1>
          <p style={{ color: "#666", marginBottom: "30px", fontSize: "18px" }}>
            Add some football kits before checking out!
          </p>
          <button 
            onClick={goHome}
            style={{
              background: "linear-gradient(45deg, #007bff, #0056b3)",
              color: "white",
              border: "none",
              padding: "16px 40px",
              borderRadius: "10px",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer",
              transition: "all 0.3s",
              width: "100%"
            }}
            onMouseOver={e => e.target.style.transform = "translateY(-3px)"}
            onMouseOut={e => e.target.style.transform = "translateY(0)"}
          >
            Browse Football Kits
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
      padding: "40px 20px"
    }}>
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center",
          marginBottom: "40px",
          flexWrap: "wrap",
          gap: "20px"
        }}>
          <button 
            onClick={goHome}
            style={{
              background: "transparent",
              color: "#333",
              border: "2px solid #333",
              padding: "12px 24px",
              borderRadius: "10px",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              transition: "all 0.3s"
            }}
            onMouseOver={e => {
              e.target.style.background = "#333";
              e.target.style.color = "white";
              e.target.style.transform = "translateX(-5px)";
            }}
            onMouseOut={e => {
              e.target.style.background = "transparent";
              e.target.style.color = "#333";
              e.target.style.transform = "translateX(0)";
            }}
          >
            ← Back to Store
          </button>
          
          <div style={{ textAlign: "center" }}>
            <h1 style={{ 
              fontSize: "42px", 
              color: "#333", 
              margin: "0 0 10px 0",
              background: "linear-gradient(45deg, #1a1a2e, #16213e)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 800
            }}>
              Checkout
            </h1>
            <p style={{ color: "#666", fontSize: "16px", margin: 0 }}>
              Complete your purchase in 3 easy steps
            </p>
          </div>
          
          <div style={{ 
            display: "flex", 
            alignItems: "center", 
            gap: "10px",
            background: "white",
            padding: "10px 20px",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}>
            <span style={{ color: "#666" }}>Items:</span>
            <span style={{ 
              background: "#ff4d4d", 
              color: "white",
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: "bold"
            }}>
              {cart.length}
            </span>
          </div>
        </div>

        {/* Progress Steps */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "40px",
          position: "relative",
          maxWidth: "800px",
          margin: "0 auto 40px"
        }}>
          <div style={{
            position: "absolute",
            top: "20px",
            left: "0",
            right: "0",
            height: "4px",
            background: "#e9ecef",
            zIndex: 1
          }}></div>
          <div style={{
            position: "absolute",
            top: "20px",
            left: "0",
            width: `${(activeStep - 1) * 50}%`,
            height: "4px",
            background: "linear-gradient(45deg, #28a745, #20c997)",
            zIndex: 2,
            transition: "width 0.5s ease"
          }}></div>
          
          {[1, 2, 3].map((step) => (
            <div key={step} style={{ textAlign: "center", zIndex: 3 }}>
              <div style={{
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                background: activeStep >= step ? "linear-gradient(45deg, #28a745, #20c997)" : "#e9ecef",
                color: activeStep >= step ? "white" : "#adb5bd",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: "bold",
                fontSize: "18px",
                margin: "0 auto 10px",
                boxShadow: activeStep >= step ? "0 4px 15px rgba(40, 167, 69, 0.3)" : "none"
              }}>
                {step}
              </div>
              <div style={{
                fontSize: "14px",
                fontWeight: "bold",
                color: activeStep >= step ? "#28a745" : "#adb5bd"
              }}>
                {step === 1 ? "Shipping" : step === 2 ? "Payment" : "Review"}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
          {/* Form Section */}
          <div style={{
            background: "white",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)"
          }}>
            <form onSubmit={handleSubmit}>
              {/* Step 1: Shipping */}
              {activeStep === 1 && (
                <div>
                  <h2 style={{ 
                    color: "#333", 
                    marginBottom: "30px", 
                    fontSize: "28px",
                    display: "flex",
                    alignItems: "center",
                    gap: "15px"
                  }}>
                    <span>🚚</span>
                    Shipping Information
                  </h2>
                  
                  <div style={{ display: "grid", gap: "20px" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          Full Name *
                        </label>
                        <input
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          Email *
                        </label>
                        <input
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                        Address *
                      </label>
                      <input
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        style={{
                          width: "100%",
                          padding: "14px",
                          border: "2px solid #e2e8f0",
                          borderRadius: "10px",
                          fontSize: "16px",
                          transition: "all 0.3s"
                        }}
                      />
                    </div>
                    
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          City *
                        </label>
                        <input
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          State *
                        </label>
                        <input
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          Postal Code *
                        </label>
                        <input
                          name="postal"
                          value={formData.postal}
                          onChange={handleChange}
                          required
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Payment */}
              {activeStep === 2 && (
                <div>
                  <h2 style={{ 
                    color: "#333", 
                    marginBottom: "30px", 
                    fontSize: "28px",
                    display: "flex",
                    alignItems: "center",
                    gap: "15px"
                  }}>
                    <span>💳</span>
                    Payment Details
                  </h2>
                  
                  <div style={{ display: "grid", gap: "20px" }}>
                    <div>
                      <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                        Card Number *
                      </label>
                      <input
                        name="card"
                        value={formData.card}
                        onChange={handleChange}
                        required
                        placeholder="1234 5678 9012 3456"
                        style={{
                          width: "100%",
                          padding: "14px",
                          border: "2px solid #e2e8f0",
                          borderRadius: "10px",
                          fontSize: "16px",
                          transition: "all 0.3s"
                        }}
                      />
                    </div>
                    
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          Expiry Date *
                        </label>
                        <input
                          name="expiry"
                          value={formData.expiry}
                          onChange={handleChange}
                          required
                          placeholder="MM/YY"
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#333" }}>
                          CVV *
                        </label>
                        <input
                          name="cvv"
                          value={formData.cvv}
                          onChange={handleChange}
                          required
                          placeholder="123"
                          style={{
                            width: "100%",
                            padding: "14px",
                            border: "2px solid #e2e8f0",
                            borderRadius: "10px",
                            fontSize: "16px",
                            transition: "all 0.3s"
                          }}
                        />
                      </div>
                    </div>
                    
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginTop: "10px" }}>
                      <input
                        type="checkbox"
                        name="saveInfo"
                        checked={formData.saveInfo}
                        onChange={handleChange}
                        style={{ width: "18px", height: "18px" }}
                      />
                      <label style={{ color: "#666", fontSize: "14px" }}>
                        Save my information for faster checkout next time
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Review */}
              {activeStep === 3 && (
                <div>
                  <h2 style={{ 
                    color: "#333", 
                    marginBottom: "30px", 
                    fontSize: "28px",
                    display: "flex",
                    alignItems: "center",
                    gap: "15px"
                  }}>
                    <span>✅</span>
                    Review Order
                  </h2>
                  
                  <div style={{ 
                    background: "#f8f9fa", 
                    padding: "25px", 
                    borderRadius: "15px",
                    marginBottom: "30px"
                  }}>
                    <h3 style={{ color: "#333", marginBottom: "20px" }}>Shipping to:</h3>
                    <p style={{ margin: "5px 0", color: "#666" }}><strong>{formData.name}</strong></p>
                    <p style={{ margin: "5px 0", color: "#666" }}>{formData.address}</p>
                    <p style={{ margin: "5px 0", color: "#666" }}>{formData.city}, {formData.state} {formData.postal}</p>
                    <p style={{ margin: "5px 0", color: "#666" }}>{formData.country}</p>
                    <p style={{ margin: "10px 0 0 0", color: "#666" }}>📧 {formData.email}</p>
                  </div>
                  
                  <div style={{ 
                    background: "#f8f9fa", 
                    padding: "25px", 
                    borderRadius: "15px"
                  }}>
                    <h3 style={{ color: "#333", marginBottom: "20px" }}>Payment Method:</h3>
                    <p style={{ margin: "5px 0", color: "#666" }}>
                      💳 Card ending in {formData.card.slice(-4)}
                    </p>
                    <p style={{ margin: "5px 0", color: "#666" }}>
                      Expires: {formData.expiry}
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between", 
                marginTop: "40px",
                gap: "15px"
              }}>
                {activeStep > 1 && (
                  <button 
                    type="button"
                    onClick={prevStep}
                    style={{
                      background: "transparent",
                      color: "#666",
                      border: "2px solid #e2e8f0",
                      padding: "15px 30px",
                      borderRadius: "10px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      flex: 1
                    }}
                  >
                    ← Back
                  </button>
                )}
                
                {activeStep < 3 ? (
                  <button 
                    type="button"
                    onClick={nextStep}
                    style={{
                      background: "linear-gradient(45deg, #007bff, #0056b3)",
                      color: "white",
                      border: "none",
                      padding: "15px 30px",
                      borderRadius: "10px",
                      fontSize: "16px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      flex: activeStep === 1 ? 1 : 2,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "10px"
                    }}
                  >
                    Continue to {activeStep === 1 ? "Payment" : "Review"}
                    <span>→</span>
                  </button>
                ) : (
                  <button 
                    type="submit"
                    style={{
                      background: "linear-gradient(45deg, #28a745, #20c997)",
                      color: "white",
                      border: "none",
                      padding: "18px 40px",
                      borderRadius: "10px",
                      fontSize: "18px",
                      fontWeight: "bold",
                      cursor: "pointer",
                      transition: "all 0.3s",
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "15px"
                    }}
                  >
                    <span>✅</span>
                    Place Order - ${finalTotal.toFixed(2)}
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Order Summary */}
          <div style={{
            background: "white",
            padding: "40px",
            borderRadius: "20px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.1)",
            height: "fit-content",
            position: "sticky",
            top: "40px"
          }}>
            <h2 style={{ 
              color: "#333", 
              marginBottom: "30px", 
              fontSize: "28px",
              display: "flex",
              alignItems: "center",
              gap: "15px"
            }}>
              <span>📦</span>
              Order Summary
            </h2>
            
            <div style={{ marginBottom: "30px" }}>
              {cart.map((item, index) => (
                <div key={item.cartId || index} style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "20px 0",
                  borderBottom: "1px solid #e9ecef",
                  gap: "15px"
                }}>
                  <div style={{
                    width: "70px",
                    height: "70px",
                    background: item.gradient || "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                    borderRadius: "10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    color: "white",
                    flexShrink: 0
                  }}>
                    {item.badge || "⚽"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <h4 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "#333" }}>
                      {item.name || "Football Kit"}
                    </h4>
                    <div style={{ display: "flex", gap: "15px", fontSize: "14px", color: "#666" }}>
                      <span>Size: <strong>{item.size}</strong></span>
                      <span>Team: <strong>{item.team}</strong></span>
                    </div>
                  </div>
                  <div style={{ fontWeight: "bold", fontSize: "18px", color: "#28a745" }}>
                    ${parseFloat(item.price || 0).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Price Breakdown */}
            <div style={{ 
              background: "#f8f9fa", 
              padding: "25px", 
              borderRadius: "15px",
              marginBottom: "30px"
            }}>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between",
                marginBottom: "15px",
                fontSize: "16px",
                color: "#666"
              }}>
                <span>Subtotal ({cart.length} items):</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between",
                marginBottom: "15px",
                fontSize: "16px",
                color: "#666"
              }}>
                <span>Shipping:</span>
                <span style={{ color: shipping === 0 ? "#28a745" : "#666" }}>
                  {shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between",
                marginBottom: "20px",
                fontSize: "16px",
                color: "#666"
              }}>
                <span>Tax:</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              
              <div style={{ 
                display: "flex", 
                justifyContent: "space-between",
                paddingTop: "20px",
                borderTop: "2px solid #dee2e6",
                fontSize: "24px",
                fontWeight: "bold",
                color: "#333"
              }}>
                <span>Total:</span>
                <span style={{ color: "#28a745" }}>${finalTotal.toFixed(2)}</span>
              </div>
              
              {shipping > 0 && (
                <div style={{ 
                  marginTop: "15px", 
                  padding: "10px",
                  background: "#e7f5ff",
                  borderRadius: "8px",
                  fontSize: "14px",
                  color: "#0066cc",
                  textAlign: "center"
                }}>
                  🚚 Add <strong>${(100 - total).toFixed(2)}</strong> more for FREE shipping!
                </div>
              )}
            </div>
            
            {/* Security Badge */}
            <div style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "15px",
              padding: "15px",
              background: "#f1f8e9",
              borderRadius: "10px",
              border: "1px solid #d4edda"
            }}>
              <div style={{ fontSize: "30px" }}>🔒</div>
              <div>
                <div style={{ fontWeight: "bold", color: "#155724" }}>Secure Checkout</div>
                <div style={{ fontSize: "13px", color: "#28a745" }}>
                  Your payment information is encrypted and secure
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}