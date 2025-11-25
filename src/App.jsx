import { useEffect, useState, useMemo } from "react";
import productsData from "./products.json";
import ProductList from "./components/ProductList";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";

export default function App() {
  const [products, setProducts] = useState([]);
  const [view, setView] = useState("list"); // list | card
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);

  // Pagination
  const productsPerPage = 8;
  const [page, setPage] = useState(1);

  // Load initial data
  useEffect(() => {
    setProducts(productsData);
  }, []);

  // Debounce search (500ms)
  useEffect(() => {
    const delay = setTimeout(() => setDebouncedSearch(search), 500);
    return () => clearTimeout(delay);
  }, [search]);

  // Filtered products
  const filteredProducts = useMemo(() => {
    return products.filter((p) =>
      p.name.toLowerCase().includes(debouncedSearch.toLowerCase())
    );
  }, [products, debouncedSearch]);

  // Pagination slice
  const startIndex = (page - 1) * productsPerPage;
  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handleAddOrEdit = (product) => {
    if (product.id) {
      // EDIT
      setProducts((prev) =>
        prev.map((item) => (item.id === product.id ? product : item))
      );
    } else {
      // ADD
      const newProduct = {
        ...product,
        id: Date.now(),
      };
      setProducts((prev) => [...prev, newProduct]);
    }
    setEditingProduct(null);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Management</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        style={{ padding: "8px", width: "300px", marginBottom: "15px" }}
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1);
        }}
      />

      {/* View Toggle */}
      <div style={{ marginBottom: "15px" }}>
        <button onClick={() => setView("list")}>List View</button>
        <button style={{ marginLeft: "10px" }} onClick={() => setView("card")}>
          Card View
        </button>
        <button
          style={{ marginLeft: "20px" }}
          onClick={() => setEditingProduct({})}
        >
          + Add Product
        </button>
      </div>

      {/* Add/Edit Form */}
      {editingProduct && (
        <ProductForm
          product={editingProduct}
          onSave={handleAddOrEdit}
          onCancel={() => setEditingProduct(null)}
        />
      )}

      {/* Product List/Card */}
      {view === "list" ? (
        <ProductList
          products={visibleProducts}
          onEdit={(product) => setEditingProduct(product)}
        />
      ) : (
        <ProductCard
          products={visibleProducts}
          onEdit={(product) => setEditingProduct(product)}
        />
      )}

      {/* Pagination */}
      <Pagination
        total={filteredProducts.length}
        perPage={productsPerPage}
        page={page}
        setPage={setPage}
      />
    </div>
  );
}
