import React, { useState } from "react";
import kits from "../context/data/kits";
import KitCard from "../components/KitCard";

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredKits = kits.filter(kit =>
    kit.name.toLowerCase().includes(search.toLowerCase()) ||
    kit.team.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <div style={{ padding: "20px", maxWidth: "1400px", margin: "0 auto" }}>
      {/* Search Bar */}
      <div style={{ 
        textAlign: "center", 
        marginBottom: "40px",
        padding: "20px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        borderRadius: "15px",
        color: "white"
      }}>
        <h1 style={{ marginBottom: "20px" }}>⚽ Find Your Perfect Football Kit</h1>
        
        <input
          type="text"
          placeholder="Search kits or teams (e.g., Barcelona, PSG)..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "100%",
            maxWidth: "600px",
            padding: "15px 25px",
            fontSize: "16px",
            border: "none",
            borderRadius: "30px",
            outline: "none",
            boxShadow: "0 5px 20px rgba(0,0,0,0.2)"
          }}
        />
        
        <p style={{ marginTop: "15px", opacity: 0.9 }}>
          {filteredKits.length} kits available
        </p>
      </div>

      {/* Kits Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
        gap: "30px",
        padding: "10px"
      }}>
        {filteredKits.length > 0 ? (
          filteredKits.map(kit => (
            <KitCard key={kit.id} kit={kit} />
          ))
        ) : (
          <div style={{
            gridColumn: "1 / -1",
            textAlign: "center",
            padding: "50px",
            background: "white",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)"
          }}>
            <p style={{ fontSize: "20px", marginBottom: "20px" }}>
              🏃‍♂️ No kits found for "{search}"
            </p>
            <button 
              onClick={() => setSearch("")}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "12px 30px",
                borderRadius: "8px",
                fontSize: "16px",
                cursor: "pointer"
              }}
            >
              Show All Kits
            </button>
          </div>
        )}
      </div>
    </div>
  );
}