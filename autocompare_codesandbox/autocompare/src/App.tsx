
import React, { useState } from "react";
import Index from "./index";
import Cardetail from "./cardetail";
import Compare from "./compare";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <>
      <nav
        style={{
          padding: "1rem 2rem",
          backgroundColor: "#ebf8ff",
          display: "flex",
          gap: "1rem",
          justifyContent: "center",
          fontWeight: "600",
          cursor: "pointer",
        }}
      >
        <span onClick={() => setPage("home")}>Home</span>
        <span onClick={() => setPage("detail")}>Car Detail</span>
        <span onClick={() => setPage("compare")}>Compare</span>
      </nav>

      {page === "home" && <Index />}
      {page === "detail" && <Cardetail />}
      {page === "compare" && <Compare />}
    </>
  );
}
