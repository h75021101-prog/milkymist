import React, { useState } from "react";

const navItems = [
  { id: "home", label: "Home", href: "#home" },
  {id: "products",label: "Products",href: "#products",
    children: [
      { id: "choco", label: "Chocolate", href: "#choco" },
      { id: "ice", label: "Ice Cream", href: "#ice" },
      { id: "paneer", label: "Paneer", href: "#paneer" },
      { id: "butter", label: "Butter", href: "#butter" },
      { id: "cheese", label: "Cheese", href: "#cheese" },
      { id: "curd", label: "Curd", href: "#curd" },
      { id: "smartchef", label: "SmartChef", href: "#smartchef" },
      { id: "asal", label: "Asal", href: "#asal" },
      { id: "ghee", label: "Ghee", href: "#ghee" },
      { id: "yogurt", label: "Fruit Yogurt", href: "#yogurt" },
      { id: "uht", label: "UHT", href: "#uht" },
      { id: "drinks", label: "Ready To Drinks", href: "#drinks" },
      { id: "food", label: "Food Enhance", href: "#food" },
      { id: "desserts", label: "Desserts", href: "#desserts" },
      { id: "condensed milk", label: "Condensed Milk", href: "#condensed milk" },
    ],
  },
  { id: "brochure", label: "Brochure", href: "#brochure" },
  { id: "nutrition", label: "Nutrition & Blogs", href: "#nutrition&blogs" },
  { id: "parlour", label: "Parlour", href: "#parlour" },
  { id: "about", label: "About us", href: "#about",
    children:[
      { id: "sus", label: "Sustainability", href: "#sus" },
      { id: "board", label: "Board of Directors", href: "#board" },
      { id: "events", label: "Events & Activities", href: "#events" },
    ],
   },
  { id: "investors", label: "Investors", href: "#investors",
    children:[
      {id:"finance", label:"Financial Informations", href:"#finance"},
      {id:"policy", label:"Policies", href:"#policy"},
      {id:"csr", label:"CSR", href:"#csr"},
      {id:"governance", label:"Corporate Governance", href:"#governance"},
      {id:"ipo", label:"IPO", href:"#ipo"},
    ],
   },
  { id: "contact", label: "Contact Us", href: "#contact" },
];

export default function NavbarButtons() {
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleMouseEnter = (id) => setOpenDropdown(id);
  const handleMouseLeave = () => setOpenDropdown(null);

  return (
    <ul className="nav">
      {navItems.map((item) => (
        <li
          key={item.id}
          className={item.children ? "nav-item dropdown" : "nav-item"}
          onMouseEnter={() => item.children && handleMouseEnter(item.id)}
          onMouseLeave={() => item.children && handleMouseLeave()}
        >
          <a
            href={item.href}
            id={item.id}
            className= "nav-link"
            role={item.children ? "button" : undefined}
            data-bs-toggle={item.children ? "dropdown" : undefined}
            aria-expanded={openDropdown === item.id ? "true" : "false"}
          >
            {item.label}
          </a>

          {item.children && (
            <ul
              className={`dropdown-menu ${openDropdown === item.id ? "show" : ""}`}
            >
              {item.children.map((child) => (
                <li key={child.id}>
                  <a className="dropdown-item" href={child.href} id={child.id}>
                    {child.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}

      <li className="nav-item">
        <button className="btn btn-primary" id="buy-now"
                  style={{ backgroundColor: "#004080", color: "white", border: "none" }}>
          Buy Now
        </button>
      </li>
    </ul>
  );
}
