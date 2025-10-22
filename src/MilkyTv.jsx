import React from "react";

function MilkyMistTV() {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "70vh", 
        backgroundImage: "url('https://static.wixstatic.com/media/60b717_8aa36e38df024860a0502035aaa87eae~mv2.jpg/v1/fill/w_1000,h_745,al_c,q_85,enc_avif,quality_auto/60b717_8aa36e38df024860a0502035aaa87eae~mv2.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.5)",
          zIndex: 1,
        }}
      ></div>

      <div
        style={{
          position: "relative",
          zIndex: 2,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "start",
          textAlign: "center",
          color: "#fff",
          padding: "50px",
        }}
      >
        <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>
          Recipes & Cooking Videos
        </h3>
        <h1 style={{ fontSize: "56px", fontWeight: "bold", marginBottom: "15px" }}>
          MilkyMist TV
        </h1>
        <p style={{ fontSize: "18px", maxWidth: "600px", marginBottom: "20px" }}>
          Tune into Milky Mist TV for your daily dose of cooking videos
        </p>
        <button
          style={{
            padding: "12px 28px",
            border: "2px solid #fff",
            borderRadius: "30px",
            background: "transparent",
            color: "#fff",
            fontSize: "16px",
            cursor: "pointer",
            transition: "all 0.3s ease",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "#3780efff";
            e.target.style.color = "#fff";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "#fff";
          }}
        >
          Watch Now
        </button>
      </div>
    </div>
  );
}

export default MilkyMistTV;
