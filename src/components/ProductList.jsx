export default function ProductList({ products, onEdit }) {
  return (
    <table border="1" width="100%" cellPadding="8">
      <thead>
        <tr>
          <th>Name</th>
          <th>Price (₹)</th>
          <th>Category</th>
          <th>Stock</th>
          <th></th>
        </tr>
      </thead>

      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="5" align="center">
              No products found
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.category}</td>
              <td>{p.stock}</td>
              <td>
                <button onClick={() => onEdit(p)}>Edit</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}
