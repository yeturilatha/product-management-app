import { useState, useEffect } from "react";

export default function ProductForm({ product, onSave, onCancel }) {
  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    stock: "",
    description: "",
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product.id) setForm(product);
  }, [product]);

  const validate = () => {
    let err = {};
    if (!form.name) err.name = "Name is required";
    if (!form.price || isNaN(form.price)) err.price = "Valid price required";
    if (!form.category) err.category = "Category is required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    onSave({ ...product, ...form });
  };

  const update = (key, val) => {
    setForm({ ...form, [key]: val });
  };

  return (
    <div style={{ padding: "20px", border: "1px solid #aaa", marginBottom: "20px" }}>
      <h3>{product.id ? "Edit Product" : "Add Product"}</h3>

      <div>
        Name: <br />
        <input value={form.name} onChange={(e) => update("name", e.target.value)} />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        Price: <br />
        <input
          value={form.price}
          type="number"
          onChange={(e) => update("price", e.target.value)}
        />
        {errors.price && <p style={{ color: "red" }}>{errors.price}</p>}
      </div>

      <div>
        Category: <br />
        <input value={form.category} onChange={(e) => update("category", e.target.value)} />
        {errors.category && <p style={{ color: "red" }}>{errors.category}</p>}
      </div>

      <div>
        Stock: <br />
        <input
          type="number"
          value={form.stock}
          onChange={(e) => update("stock", e.target.value)}
        />
      </div>

      <div>
        Description: <br />
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
        />
      </div>

      <br />

      <button onClick={handleSubmit}>Save</button>
      <button style={{ marginLeft: "10px" }} onClick={onCancel}>
        Cancel
      </button>
    </div>
  );
}
