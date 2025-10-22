import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, FreeMode } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/free-mode";

const images = [
  "/src/assets/product1.png",
  "/src/assets/product2.png",
  "/src/assets/product3.png",
  "/src/assets/product4.png",
  "/src/assets/product5.png",
  "/src/assets/product6.png",
  "/src/assets/product7.png",
  "/src/assets/product8.png",
  "/src/assets/product9.png",
  "/src/assets/product10.png",
  "/src/assets/product11.png",
  "/src/assets/product12.png",
  "/src/assets/product13.png",
  "/src/assets/product14.png",
  "/src/assets/product15.png",
  "/src/assets/product16.png",
  "/src/assets/product17.png",


];

export default function SmallSlider() {
  return (
    <div style={{ marginTop: "40px" }}>
      <Swiper
        modules={[Autoplay, FreeMode]}
        spaceBetween={3}
        slidesPerView={5}         
        loop={true}       
        freeMode={true}       
        autoplay={{
          delay: 0,            
          disableOnInteraction: false,
        }}
        speed={4000}               
      >
        {images.map((src, index) => (
          <SwiperSlide key={index}>
            <img
              src={src}
              alt={`slide-${index}`}
              style={{
                width: "100%",
                height: "450px",  
                objectFit: "cover",
              }}
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
