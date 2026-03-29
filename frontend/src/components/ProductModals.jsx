const ModalOverlay = ({ children }) => (
  <div className="modal d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 1050 }}>
    <div className="modal-dialog modal-dialog-centered modal-lg">
      <div className="modal-content shadow-lg border-0 rounded-4">
        {children}
      </div>
    </div>
  </div>
);

const ProductModals = ({
  viewingProduct, setViewingProduct,
  editingProduct, setEditingProduct, handleUpdate,
  isAdding, setIsAdding, handleAdd, newProduct, setNewProduct
}) => {
  return (
    <>
      {/* MODAL XEM CHI TIẾT */}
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

      {/* MODAL SỬA */}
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

      {/* MODAL THÊM */}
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
    </>
  );
};

export default ProductModals;