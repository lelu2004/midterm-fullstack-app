import { useState, useEffect } from 'react';
import axios from 'axios';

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

  // --- LOGIC GOM NHÓM SẢN PHẨM THEO DANH MỤC ---
  const groupedProducts = products.reduce((group, product) => {
    const { category } = product;
    // Nếu nhóm này chưa có, tạo mảng rỗng
    if (!group[category]) {
      group[category] = [];
    }
    // Đẩy sản phẩm vào nhóm tương ứng
    group[category].push(product);
    return group;
  }, {});

  const ModalOverlay = ({ children }) => (
    <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1050 }}>
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content shadow-lg border-0 rounded-4">
          {children}
        </div>
      </div>
    </div>
  );

  return (
    <div className="container mt-5 mb-5">
      {/* Tiêu đề & Nút thêm mới */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-dark fw-bold mb-0">Tech<span className="text-primary">Store</span> Admin</h2>
        <button className="btn btn-primary fw-bold shadow-sm rounded-pill px-4" onClick={() => setIsAdding(true)}>
          + Thêm Mới
        </button>
      </div>

      {error && <div className="alert alert-danger rounded-3">{error}</div>}

      {/* Thanh Công Cụ Lọc */}
      <div className="bg-white p-3 rounded-4 shadow-sm mb-5 border">
        <div className="row g-2 align-items-center">
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-transparent border-end-0">🔍</span>
              <input type="text" className="form-control border-start-0 ps-0" placeholder="Tìm tên sản phẩm..." 
                value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
            </div>
          </div>
          <div className="col-md-4">
            <select className="form-select border-0 bg-light" value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
              <option value="">Tất cả danh mục</option>
              <option value="Phone">Điện thoại (Phone)</option>
              <option value="Laptop">Máy tính xách tay (Laptop)</option>
              <option value="Tablet">Máy tính bảng (Tablet)</option>
              <option value="Audio">Âm thanh (Audio)</option>
            </select>
          </div>
          <div className="col-md-3">
            <button className="btn btn-light w-100 text-muted" onClick={handleClearFilter}>Làm mới bộ lọc</button>
          </div>
        </div>
      </div>

      {/* CÁC MODAL */}
      {viewingProduct && (
        <ModalOverlay>
          <div className="modal-header border-0 pb-0">
            <button className="btn-close" onClick={() => setViewingProduct(null)}></button>
          </div>
          <div className="modal-body pt-0 pb-4 px-4">
            <div className="row align-items-center">
              <div className="col-md-6 text-center">
                <img src={viewingProduct.image} alt={viewingProduct.name} className="img-fluid rounded-4 shadow-sm" style={{ maxHeight: '300px', objectFit: 'cover' }} />
              </div>
              <div className="col-md-6 mt-3 mt-md-0">
                <span className="badge bg-primary text-uppercase px-2 py-1 mb-2">{viewingProduct.category}</span>
                <h3 className="fw-bold text-dark">{viewingProduct.name}</h3>
                <h2 className="text-danger fw-bold my-3">${viewingProduct.price.toLocaleString()}</h2>
                <div className="p-3 bg-light rounded-3 mb-3">
                  <p className="mb-0 text-muted">
                    Trạng thái kho: {viewingProduct.stock === 0 ? (
                      <strong className="text-danger">Hết hàng</strong>
                    ) : (
                      <strong className="text-dark">{viewingProduct.stock} sản phẩm</strong>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ModalOverlay>
      )}

      {editingProduct && (
        <ModalOverlay>
            <div className="modal-header bg-warning text-dark"><h5 className="modal-title fw-bold">Sửa sản phẩm</h5><button className="btn-close" onClick={() => setEditingProduct(null)}></button></div>
            <form onSubmit={handleUpdate}><div className="modal-body row g-3">
              <div className="col-md-6"><label className="form-label fw-bold">Tên</label><input type="text" className="form-control" required value={editingProduct.name} onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})} /></div>
              <div className="col-md-6"><label className="form-label fw-bold">Danh mục</label><input type="text" className="form-control" required value={editingProduct.category} onChange={(e) => setEditingProduct({...editingProduct, category: e.target.value})} /></div>
              <div className="col-md-4"><label className="form-label fw-bold">Giá ($)</label><input type="number" className="form-control" required min="1" value={editingProduct.price} onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})} /></div>
              <div className="col-md-4"><label className="form-label fw-bold">Tồn kho</label><input type="number" className="form-control" required min="0" value={editingProduct.stock} onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})} /></div>
              <div className="col-md-12"><label className="form-label fw-bold">URL Ảnh</label><input type="text" className="form-control" required value={editingProduct.image} onChange={(e) => setEditingProduct({...editingProduct, image: e.target.value})} /></div>
            </div><div className="modal-footer"><button type="submit" className="btn btn-warning fw-bold w-100">Lưu thay đổi</button></div></form>
        </ModalOverlay>
      )}

      {isAdding && (
        <ModalOverlay>
            <div className="modal-header bg-primary text-white"><h5 className="modal-title fw-bold">Thêm sản phẩm mới</h5><button className="btn-close btn-close-white" onClick={() => setIsAdding(false)}></button></div>
            <form onSubmit={handleAdd}><div className="modal-body row g-3">
              <div className="col-md-6"><label className="form-label fw-bold">Tên</label><input type="text" className="form-control" required value={newProduct.name} onChange={(e) => setNewProduct({...newProduct, name: e.target.value})} /></div>
              <div className="col-md-6"><label className="form-label fw-bold">Danh mục</label><input type="text" className="form-control" required value={newProduct.category} onChange={(e) => setNewProduct({...newProduct, category: e.target.value})} /></div>
              <div className="col-md-4"><label className="form-label fw-bold">Giá ($)</label><input type="number" className="form-control" required min="1" value={newProduct.price} onChange={(e) => setNewProduct({...newProduct, price: e.target.value})} /></div>
              <div className="col-md-4"><label className="form-label fw-bold">Tồn kho</label><input type="number" className="form-control" required min="0" value={newProduct.stock} onChange={(e) => setNewProduct({...newProduct, stock: e.target.value})} /></div>
              <div className="col-md-12"><label className="form-label fw-bold">URL Ảnh</label><input type="text" className="form-control" required value={newProduct.image} onChange={(e) => setNewProduct({...newProduct, image: e.target.value})} /></div>
            </div><div className="modal-footer"><button type="submit" className="btn btn-primary fw-bold w-100">Thêm vào kho</button></div></form>
        </ModalOverlay>
      )}

      {/* --- KHU VỰC HIỂN THỊ DẠNG LƯỚI THEO TỪNG DANH MỤC --- */}
      {loading ? (
        <div className="text-center p-5"><div className="spinner-border text-primary" role="status"></div></div>
      ) : (
        <div>
          {Object.keys(groupedProducts).length > 0 ? (
            // Lặp qua từng danh mục (Category)
            Object.keys(groupedProducts).map((category) => (
              <div key={category} className="mb-5">
                {/* Tiêu đề của Danh mục */}
                <h4 className="fw-bold text-dark mb-4 pb-2 border-bottom border-2 border-primary d-inline-block">
                  <span className="text-primary me-2">|</span> Danh mục: {category}
                </h4>
                
                {/* Lưới sản phẩm của danh mục đó */}
                <div className="row g-4">
                  {groupedProducts[category].map((product) => (
                    <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={product.id}>
                      <div className="card h-100 border-0 shadow-sm rounded-4 overflow-hidden position-relative hover-lift">
                        <div className="bg-light text-center" style={{ height: '220px', padding: '20px' }}>
                          <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                        </div>
                        <div className="card-body d-flex flex-column pt-3">
                          <h5 className="card-title fw-bold text-dark text-truncate" title={product.name}>
                            {product.name}
                          </h5>
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="text-danger fw-bold fs-5">${product.price.toLocaleString()}</span>
                            {product.stock === 0 ? (
                                <span className="badge bg-danger">Hết hàng</span>
                              ) : (
                                <small className="text-muted">Kho: {product.stock}</small>
                              )}
                          </div>
                          <div className="mt-auto d-flex gap-2">
                            <button className="btn btn-light border btn-sm flex-fill fw-semibold text-primary" onClick={() => setViewingProduct(product)}>Xem</button>
                            <button className="btn btn-light border btn-sm flex-fill fw-semibold text-warning" onClick={() => setEditingProduct(product)}>Sửa</button>
                            <button className="btn btn-light border btn-sm flex-fill fw-semibold text-danger" onClick={() => handleDelete(product.id)}>Xóa</button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <h4 className="text-muted">Không tìm thấy sản phẩm nào!</h4>
            </div>
          )}
        </div>
      )}
      
      <style>{`
        .hover-lift { transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out; }
        .hover-lift:hover { transform: translateY(-5px); box-shadow: 0 .5rem 1rem rgba(0,0,0,.15)!important; }
      `}</style>
    </div>
  );
}

export default App;