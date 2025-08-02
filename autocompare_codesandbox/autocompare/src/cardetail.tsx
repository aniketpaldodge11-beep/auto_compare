
import React, { useState, useEffect } from "react";
import { sampleVariants } from "./data";

function Viewer360({ frames }) {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const iv = setInterval(() => {
      setIndex(i => (i + 1) % frames.length);
    }, 200);
    return () => clearInterval(iv);
  }, [frames]);
  return (
    <div style={{ width: "100%", height: 260, background: "#f1f5fe", borderRadius: 8, position: "relative", overflow: "hidden" }}>
      <img src={frames[index]} alt="360 view" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      <div style={{ position: "absolute", bottom: 6, right: 6, background: "rgba(255,255,255,0.8)", padding: "2px 6px", borderRadius: 4, fontSize: 12 }}>
        Frame {index+1}/{frames.length}
      </div>
    </div>
  );
}

export default function Cardetail() {
  const variant = sampleVariants[0];
  return (
    <main style={{ padding: "2rem", maxWidth: 1000, margin: "auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700 }}>{variant.brandName} {variant.modelName} - {variant.name}</h1>
      <div style={{ color: "#2563eb", fontWeight: 600, margin: "8px 0" }}>{variant.price_odisha}</div>
      <div style={{ display: "flex", gap: 24, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 350px" }}>
          {variant.view360 && variant.view360.frames ? (
            <Viewer360 frames={variant.view360.frames} />
          ) : (
            <img src={variant.images.front} alt="front" style={{ width: "100%", borderRadius: 8 }} />
          )}
          <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
            {["front","rear","left","right","interior"].map(p => (
              <img key={p} src={variant.images[p]} alt={p} style={{ width:80, height:60, objectFit:"cover", borderRadius:6, border:"1px solid #d1d5db" }} />
            ))}
          </div>
        </div>
        <div style={{ flex: "1 1 300px" }}>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontWeight:600 }}>Available Colours</div>
            <div style={{ display:"flex", gap:8, marginTop:6 }}>
              {variant.colours.map(c => (
                <div key={c.name} title={c.name} style={{ width:24, height:24, borderRadius:"50%", border:"1px solid #ccc", backgroundColor:c.hex }} />
              ))}
            </div>
          </div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontWeight:600 }}>Specifications</div>
            <ul style={{ paddingLeft:20, marginTop:6 }}>
              <li>Engine: {variant.specs.engine}</li>
              <li>Transmission: {variant.specs.transmission}</li>
              <li>Mileage: {variant.specs.mileage}</li>
            </ul>
          </div>
          <div style={{ marginBottom:12 }}>
            <div style={{ fontWeight:600 }}>Features</div>
            <div style={{ display:"flex", flexWrap:"wrap", gap:6, marginTop:6 }}>
              {variant.features.map(f => (
                <div key={f} style={{ background:"#dbeafe", padding:"4px 8px", borderRadius:4, fontSize:12 }}>{f}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
