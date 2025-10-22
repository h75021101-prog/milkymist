import React from "react";

const footItems = [
  { id: "online", label: "Online Store", href: "#online" },
  { id: "products", label: "Products", href: "#products" },
  { id: "reach", label: "Reach Us", href: "#reach" },
  { id: "about", label: "About Us", href: "#about" },
  { id: "privacy", label: "Privacy Policy", href: "#privacy" },
  { id: "terms", label: "Terms of Use", href: "#terms" },
];

function Footer() {
  return (
    <footer
      id="footer"
      className="footer"
      style={{
        background: "#191443ff",
        color: "white",
        padding: "30px 50px",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
        }}
      >
        <h1 style={{ fontFamily: "sans-serif", fontWeight: "bold" }}>
          milkymist
        </h1>
        <ul
          className="foot"
          style={{
            listStyle: "none",
            display: "flex",
            justifyContent: "center",
            fontSize: "20px",
            gap: "30px",
            padding: 0,
            margin: "10px 0",
          }}
        >
          {footItems.map((item) => (
            <li key={item.id} style={{ margin: "5px 0" }}>
              <a
                href={item.href}
                style={{ color: "white", textDecoration: "none" }}
              >
                {item.label}
              </a>
            </li>
          ))}

          <li>
            <a
              href="https://www.linkedin.com/company/milkymist/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://static.wixstatic.com/media/11062b_7dcffe5daf2944b7be0a46ac6d472634~mv2.png"
                alt="LinkedIn"
                style={{ height: "40px" }}
              />
            </a>
          </li>

          <li>
            <a
              href="https://www.facebook.com/milkymistdairy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://static.wixstatic.com/media/11062b_f4e3e7f537ff4762a1914aa14e3e36b9~mv2.png"
                alt="Facebook"
                style={{ height: "40px" }}
              />
            </a>
          </li>

          <li>
            <a
              href="https://www.youtube.com/milkymistdairy"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://static.wixstatic.com/media/11062b_c67939a99eaf442d95d3f851857ceedf~mv2.png"
                alt="YouTube"
                style={{ height: "40px" }}
              />
            </a>
          </li>

          <li>
            <a
              href="https://www.instagram.com/milkymistdairy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://static.wixstatic.com/media/11062b_603340b7bcb14e7785c7b65b233cd9f9~mv2.png"
                alt="Instagram"
                style={{ height: "40px" }}
              />
            </a>
          </li>
        </ul>
      </div>
      <hr />
      <p style={{ textAlign: "center" }}>
        © Copyright 2024. All Rights Reserved
      </p>
    </footer>
  );
}

export default Footer;
