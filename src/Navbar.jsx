import React, { useEffect, useState } from "react";
import NavbarButtons from "./NavbarButtons";

function Navbar() {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < lastScrollY) {
        setVisible(true);
      } else if (window.scrollY > lastScrollY) {
        setVisible(false);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className="navbar"
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        background: "white",
        transition: "transform 0.6s ease-in-out",
        transform: visible ? "translateY(0)" : "translateY(-100%)",
        zIndex: 1000,
      }}
    >
      <div className="logo" style={{ marginRight: "150px", marginLeft: "25px" }}>
        <img
          src="https://static.wixstatic.com/media/972f01_eec37aaba55849debf25ce804b886daa~mv2.png/v1/crop/x_4,y_0,w_436,h_120/fill/w_290,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/MMD.png"
          alt="Milky Mist Logo"
          style={{ height: "40px" }}
        />
      </div>
      <NavbarButtons />
    </nav>
  );
}

export default Navbar;


