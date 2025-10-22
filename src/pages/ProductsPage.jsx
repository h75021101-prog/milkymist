import React from "react";

const images = [
  "https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_1225,h_800,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png",
  "https://static.wixstatic.com/media/60b717_c20eda176fd54a0386c0d39ba3acf5be~mv2.jpg/v1/fill/w_1225,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_c20eda176fd54a0386c0d39ba3acf5be~mv2.jpg",
  "https://static.wixstatic.com/media/60b717_82d38d6f035b442d825082a009d78ac1~mv2.png/v1/fill/w_1225,h_800,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_82d38d6f035b442d825082a009d78ac1~mv2.png",
  "https://static.wixstatic.com/media/60b717_4b4e79b00e654545b3aa15a7f8b35203~mv2.jpg/v1/fill/w_1225,h_800,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_4b4e79b00e654545b3aa15a7f8b35203~mv2.jpg"
];

function ProductHome() {
  return (
    <div style={{marginTop:"80px"}}>
      <div id="carouselExampleIndicators" className="carousel slide" data-bs-ride="carousel" data-bs-interval="3000">
        <div className="carousel-indicators">
          {images.map((_, index) => (
            <button
              key={index}
              type="button"
              data-bs-target="#carouselExampleIndicators"
              data-bs-slide-to={index}
              className={index === 0 ? "active" : ""}
              aria-current={index === 0 ? "true" : undefined}
              aria-label={`Slide ${index + 1}`}
            ></button>
          ))}
        </div>

        <div className="carousel-inner">
          {images.map((img, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? "active" : ""} img-fluid`}
            >
              <img
                src={img}
                className="d-block w-100 vh-100 object-fit-cover"
                alt={`Slide ${index + 1}`}
              />
            </div>
          ))}
        </div>

        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleIndicators"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default ProductHome;
