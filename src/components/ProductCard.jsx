export default function ProductCard({ products, onEdit }) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
        gap: "20px",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            borderRadius: "8px",
            background: "#fafafa",
          }}
        >
          <h3>{p.name}</h3>
          <p>₹ {p.price}</p>
          <p>Category: {p.category}</p>
          <p>Stock: {p.stock}</p>
          <button onClick={() => onEdit(p)}>Edit</button>
        </div>
      ))}

      {products.length === 0 && <p>No products found.</p>}
    </div>
  );
}
