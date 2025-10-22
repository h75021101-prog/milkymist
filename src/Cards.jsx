import React from "react";

const products = [
  {
    id: 1,
    title: "Ice cream",
    desc: "Scoop into Happiness! Our latest Ice Cream creations are here to delight your taste buds – A frosty adventure awaits!",
    img: "https://static.wixstatic.com/media/60b717_9d5d42cf64d84f638bf9794a01ece25a~mv2.png/v1/crop/x_109,y_109,w_861,h_861/fill/w_622,h_622,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/SugarFree%20Ice.png",
  },
  {
    id: 2,
    title: "Milk Shakes(Coffee, Butterscotch)",
    desc: "Introducing our Coffee and Butterscotch milkshake variants—the ultimate pick-me-up for your day! Guaranteed to keep you refreshed all day. indulge in pure delight with every sip.",
    img: "https://static.wixstatic.com/media/60b717_5bb6025313b8448c92f460d71188298f~mv2.png/v1/fill/w_622,h_622,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/coffee%20milk%20shakepsd.png",
  },
  {
    id: 3,
    title: "Capella Chocolate",
    desc: "Introducing Capella, our exceptional assortment of chocolate delights. Immerse yourself in the rich velvety goodness that promises to delight your taste buds with every bite.",
    img: "https://static.wixstatic.com/media/60b717_80c5f0e4829a48b48c5316491c0fa5fb~mv2.png/v1/crop/x_0,y_500,w_4000,h_4000/fill/w_622,h_622,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/DSC00269_2-min.png",
  },
    {
    id: 4,
    title: "Greek Yogurt Honey & Fig",
    desc: "Introducing our new Greek yogurt blend:creamy,probiotic-packed. With honey and figs for a sweet, healthy start to your day!",
    img: "https://static.wixstatic.com/media/60b717_11281a0fcc22467c8adc02f4568fea62~mv2.jpg/v1/fill/w_622,h_622,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/honey%20fig%20copy.jpg",
  },
  {
    id: 5,
    title: "SKYR Yogurt",
    desc: "Milky Mist has launched Skyr Yogurt in two convenient sizes-700g and 225g.",
    img: "https://static.wixstatic.com/media/60b717_d80208967436484ab7eb255340910c81~mv2.webp/v1/fill/w_622,h_622,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/SKYR%20700g.webp",
  },
  {
    id: 6,
    title: "Greek Yogurt",
    desc: "Greek Yogurt is now available in three refreshing flavors Bluberry, Mango, and Peach.",
    img: "https://static.wixstatic.com/media/60b717_95000ada82ba46ee9618baacb917d24c~mv2.webp/v1/fill/w_622,h_622,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/BLUEBERRY%20greek%20yogurt.webp",
  },
];

function Cards() {
    const sectionStyle = {
    textAlign: "center",
    padding: "60px 20px",
  };

  const headingStyle = {
    fontSize: "54px",
    fontWeight: "bold",
    color: "#1a115f",
    marginBottom: "20px",
  };

  const containerStyle = {
    display: "flex",
    flexWrap: "wrap", 
    gap: "20px",
    justifyContent: "center",
    padding: "40px",
  };

  const cardStyle = {
    background: "#fff",
    borderRadius: "45px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    padding: "20px",
    textAlign: "center",
    width: "350px",
    transition: "transform 0.3s ease, box-shadow 0.3s ease",
    cursor: "pointer",
  };

  const imgStyle = {
    width: "100%",
    borderRadius: "25px",
    marginBottom: "15px",
  };

  const badgeStyle = {
    display: "inline-block",
    background: "#1a115f",
    color: "#fff",
    padding: "5px 15px",
    borderRadius: "25px",
    fontSize: "14px",
    marginBottom: "10px",
  };

  const titleStyle = {
    color: "#1a115f",
    margin: "15px 0",
    fontWeight:"bold",
  };

  const descStyle = {
    fontSize: "16px",
    color: "#444",
  };

  return (
    <div style={sectionStyle}>
      <h1 style={headingStyle}>Latest Updates</h1>
    <div style={containerStyle}>
      {products.map((p) => (
        <div
          key={p.id}
          style={cardStyle}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-10px)";
            e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
          }}
        >
          <img src={p.img} alt={p.title} style={imgStyle} />
          <div style={badgeStyle}>New Launch</div>
          <h6 style={titleStyle}>{p.title}</h6>
          <p style={descStyle}>{p.desc}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Cards;
