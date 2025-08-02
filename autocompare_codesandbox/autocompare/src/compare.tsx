
import React from "react";
import { sampleVariants } from "./data";

export default function Compare() {
  const variants = [sampleVariants[0], sampleVariants[1]];
  return (
    <main style={{ padding: "2rem", maxWidth: 1000, margin: "auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>Compare Cars</h1>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 700 }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid #cbd5e0", padding: 8, background: "#eef8ff" }}>Specification</th>
              {variants.map(v => (
                <th key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8, background: "#eef8ff", textAlign: "center" }}>
                  {v.brandName} {v.modelName} - {v.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ border: "1px solid #cbd5e0", padding: 8, fontWeight: 600 }}>Price</td>
              {variants.map(v => (
                <td key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8 }}>{v.price_odisha}</td>
              ))}
            </tr>
            <tr>
              <td style={{ border: "1px solid #cbd5e0", padding: 8, fontWeight: 600 }}>Engine</td>
              {variants.map(v => (
                <td key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8 }}>{v.specs.engine}</td>
              ))}
            </tr>
            <tr>
              <td style={{ border: "1px solid #cbd5e0", padding: 8, fontWeight: 600 }}>Mileage</td>
              {variants.map(v => (
                <td key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8 }}>{v.specs.mileage}</td>
              ))}
            </tr>
            <tr>
              <td style={{ border: "1px solid #cbd5e0", padding: 8, fontWeight: 600 }}>Transmission</td>
              {variants.map(v => (
                <td key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8 }}>{v.specs.transmission}</td>
              ))}
            </tr>
            <tr>
              <td style={{ border: "1px solid #cbd5e0", padding: 8, fontWeight: 600 }}>Features</td>
              {variants.map(v => (
                <td key={v.id} style={{ border: "1px solid #cbd5e0", padding: 8 }}>{v.features.join(", ")}</td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
