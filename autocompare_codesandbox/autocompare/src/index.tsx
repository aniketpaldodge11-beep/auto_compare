
import React from "react";
import { sampleVariants } from "./data";

export default function Index() {
  return (
    <main style={{ padding: "2rem", maxWidth: 1000, margin: "auto" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 12 }}>
        AutoCompare Odisha
      </h1>
      <p style={{ marginBottom: 16 }}>
        Browse top variants and add to comparison (max 3).
      </p>
      {sampleVariants.map(v => (
        <div key={v.id} style={{ border: "1px solid #d1e7ff", borderRadius: 8, padding: 16, marginBottom: 12 }}>
          <div style={{ fontWeight: 700 }}>{v.brandName} {v.modelName} - {v.name}</div>
          <div style={{ color: "#2563eb", fontWeight: 600 }}>{v.price_odisha}</div>
          <div>Engine: {v.specs.engine}</div>
          <div>Mileage: {v.specs.mileage} | {v.specs.transmission}</div>
        </div>
      ))}
    </main>
  );
}
