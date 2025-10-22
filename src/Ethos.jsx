import React from "react";

const products = [
  {
    id: 1,
    title: "Assured Quality",
    desc: "To deliver top quality products is Milky Mist's utmost priority. At every stage of the production process, strict monitoring and quality control are ensure by a advanced machinery and operational efficiency.",
    img: "https://static.wixstatic.com/media/a58185_cff84bff13204f8dae2bb58c8ace013f~mv2.png/v1/crop/x_0,y_0,w_162,h_158/fill/w_172,h_168,al_c,lg_1,q_85,enc_avif,quality_auto/Screenshot%202020-10-20%20at%202_52_30%20AM.png",
  },
  {
    id: 2,
    title: "Capitalising Community",
    desc: "Milky Mist has developed a structured milk procurement system that ensures a steady supply of high-quality raw milk. Our manufacturing facility in Perundurai, Erode District, Tamil Nadu, benefits from strong ties with the region’s dairy farming community, supporting consistent and efficient sourcing practices.",
    img: "https://static.wixstatic.com/media/a58185_7f8f94b207f7455aad97621e121ad4e8~mv2.png/v1/fill/w_107,h_105,al_c,lg_1,q_85,enc_avif,quality_auto/Screenshot%202020-10-20%20at%202_52_09%20AM.png",
  },
  {
    id: 3,
    title: "Green Energy",
    desc: "The best gift we can give the future generations is the green earth. We generate renewable energy - 24 MW from solar plants and 2 MW from wind plant situated in Tamil Nadu.",
    img: "https://static.wixstatic.com/media/a58185_b5a6bcdcec5b460cad8aa82dc005181a~mv2.png/v1/crop/x_5,y_11,w_59,h_58/fill/w_83,h_81,al_c,lg_1,q_85,enc_avif,quality_auto/Screenshot%202020-10-20%20at%202_52_00%20AM.png",
  },
];

function Ethos() {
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
    gap: "70px",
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
    // transition: "transform 0.3s ease, box-shadow 0.3s ease",
    // cursor: "pointer",
  };

  const imgStyle = {
    width: "30%",
    borderRadius: "25px",
    marginBottom: "15px",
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
      <h1 style={headingStyle}>Our Ethos</h1>
    <div style={containerStyle}>
      {products.map((p) => (
        <div
          key={p.id}
          style={cardStyle}
        //   onMouseEnter={(e) => {
        //     e.currentTarget.style.transform = "translateY(-10px)";
        //     e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.2)";
        //   }}
        //   onMouseLeave={(e) => {
        //     e.currentTarget.style.transform = "translateY(0)";
        //     e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
        //   }}
        >
          <img src={p.img} alt={p.title} style={imgStyle} />
          <h4 style={titleStyle}>{p.title}</h4>
          <p style={descStyle}>{p.desc}</p>
        </div>
      ))}
    </div>
    </div>
  );
}

export default Ethos;

