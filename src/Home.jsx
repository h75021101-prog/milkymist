import React from "react";

const images = [
  "https://static.wixstatic.com/media/60b717_05b95c49b03a475f947955dbeea6e6e6~mv2.jpg/v1/fill/w_1901,h_961,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_05b95c49b03a475f947955dbeea6e6e6~mv2.jpg",
  "https://corporatemaldives.com/wp-content/uploads/2024/02/WhatsApp-Image-2024-02-28-at-16.43.57-1024x490.jpeg",
  "https://static.wixstatic.com/media/60b717_b333ac042f1c4ba09c8bf7fa7efc28d6~mv2.jpg/v1/fill/w_1383,h_699,al_c,q_85,enc_avif,quality_auto/60b717_b333ac042f1c4ba09c8bf7fa7efc28d6~mv2.jpg",
  "https://static.wixstatic.com/media/60b717_2e7c4cde67ce4882894546af1523b2ed~mv2.jpg/v1/fill/w_1561,h_789,al_c,q_85,enc_avif,quality_auto/60b717_2e7c4cde67ce4882894546af1523b2ed~mv2.jpg",
  "https://static.wixstatic.com/media/60b717_8ccc353a7f9b475986113414de49976f~mv2.webp/v1/fill/w_1901,h_961,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_8ccc353a7f9b475986113414de49976f~mv2.webp",
  "https://static.wixstatic.com/media/60b717_fab50004849048618a89fb8df342a8dd~mv2.png/v1/crop/x_18,y_0,w_829,h_598/fill/w_829,h_598,al_c,q_90,enc_avif,quality_auto/Product%20condensed%20milk.png",
  "https://static.wixstatic.com/media/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png/v1/fill/w_1901,h_961,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_5df9caeffc314c39ae50d5c80afcbbe0~mv2.png",
  "https://static.wixstatic.com/media/60b717_c20eda176fd54a0386c0d39ba3acf5be~mv2.jpg/v1/fill/w_1901,h_961,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_c20eda176fd54a0386c0d39ba3acf5be~mv2.jpg",
  "https://static.wixstatic.com/media/60b717_82d38d6f035b442d825082a009d78ac1~mv2.png/v1/fill/w_1901,h_961,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/60b717_82d38d6f035b442d825082a009d78ac1~mv2.png",
  "https://static.wixstatic.com/media/01ef4d_06527a0602cf40288bdf38d737067f1f~mv2.png/v1/fill/w_918,h_720,al_c,q_90,enc_avif,quality_auto/01ef4d_06527a0602cf40288bdf38d737067f1f~mv2.png"
];

function Home() {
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

export default Home;
