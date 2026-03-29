import { useState, useEffect } from 'react';
import axios from 'axios';
import FilterBar from './components/FilterBar';
import ProductGrid from './components/ProductGrid';
import ProductModals from './components/ProductModals';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [isAdding, setIsAdding] = useState(false);
  const [newProduct, setNewProduct] = useState({ name: '', category: '', price: '', image: '', stock: '' });
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (filterCategory) params.append('category', filterCategory);
      
      const response = await axios.get(`http://localhost:5000/products?${params.toString()}`);
      setProducts(response.data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError("Không thể tải dữ liệu. Vui lòng kiểm tra Backend.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => { fetchProducts(); }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm, filterCategory]);

  const handleClearFilter = () => {
    setSearchTerm('');
    setFilterCategory('');
    axios.get('http://localhost:5000/products').then(res => setProducts(res.data));
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...newProduct, price: Number(newProduct.price), stock: Number(newProduct.stock) };
      await axios.post('http://localhost:5000/products', payload);
      fetchProducts();
      setNewProduct({ name: '', category: '', price: '', image: '', stock: '' });
      setIsAdding(false);
    } catch (err) {
      alert("Lỗi khi thêm: " + (err.response?.data?.message || err.message));
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa?")) return;
    try {
      await axios.delete(`http://localhost:5000/products/${id}`);
      fetchProducts();
    } catch (err) {
      alert("Lỗi khi xóa!");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const payload = { ...editingProduct, price: Number(editingProduct.price), stock: Number(editingProduct.stock) };
      await axios.put(`http://localhost:5000/products/${editingProduct.id}`, payload);
      setEditingProduct(null);
      fetchProducts(); 
    } catch (err) {
      alert("Lỗi khi cập nhật: " + (err.response?.data?.message || err.message));
    }
  };

  const groupedProducts = products.reduce((group, product) => {
    const { category } = product;
    if (!group[category]) group[category] = [];
    group[category].push(product);
    return group;
  }, {});

  return (
    <div className="container mt-5 mb-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark fw-bold mb-0">Tech<span className="text-primary">Store</span> Admin</h2>
        <button className="btn btn-primary fw-bold shadow-sm rounded-pill px-4" onClick={() => setIsAdding(true)}>
          + Thêm Mới
        </button>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}

      <FilterBar 
        searchTerm={searchTerm} setSearchTerm={setSearchTerm}
        filterCategory={filterCategory} setFilterCategory={setFilterCategory}
        handleClearFilter={handleClearFilter} setIsAdding={setIsAdding}
      />

      <ProductGrid 
        loading={loading} groupedProducts={groupedProducts}
        setViewingProduct={setViewingProduct} setEditingProduct={setEditingProduct} 
        handleDelete={handleDelete}
      />

      <ProductModals 
        viewingProduct={viewingProduct} setViewingProduct={setViewingProduct}
        editingProduct={editingProduct} setEditingProduct={setEditingProduct} handleUpdate={handleUpdate}
        isAdding={isAdding} setIsAdding={setIsAdding} handleAdd={handleAdd} newProduct={newProduct} setNewProduct={setNewProduct}
      />
      
      <style>{`
        .hover-lift { transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out; }
        .hover-lift:hover { transform: translateY(-5px); box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
      `}</style>
    </div>
  );
}

export default App;