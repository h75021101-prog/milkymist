import React from "react";

const posts = [
  {
    id: 1,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSxjrCbX5DTeJ5LkDCljyutNUpqKvES_fxvRw&s", 
    
  },
  {
    id: 2,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTea_380HwZcYy7Y9Z38oL_YzR9mrXoNQSu9A&s",
  },
  {
    id: 3,
    src: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGIrxNSJfWwfK9sln940SuGUcxcWExRLFVng&s",
  },
];

export default function Dairy() {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>milkymistdairy</h2>
        <button
          style={styles.followBtn}
          title="This will open Instagram in a new tab"
          onClick={() =>
            window.open("https://www.instagram.com/milkymistdairy/", "_blank")
          }
        >
          Follow
        </button>
      </div>

      
      <div style={styles.grid}>
        {posts.map((post) => (
          <div key={post.id} style={styles.card}>
            <img src={post.src} alt="post" style={styles.media} />
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "0 auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
  },
  title: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#333",
  },
  followBtn: {
    padding: "6px 14px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    background: "#fff",
    cursor: "pointer",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
    gap: "15px",
  },
  card: {
    position: "relative",
    borderRadius: "10px",
    overflow: "hidden",
    background: "#f5f5f5",
  },
  media: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
  },
};
