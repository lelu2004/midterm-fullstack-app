const ProductGrid = ({ 
  loading, groupedProducts, 
  setViewingProduct, setEditingProduct, handleDelete 
}) => {
  if (loading) {
    return <div className="text-center p-5"><div className="spinner-border text-primary" role="status"></div></div>;
  }

  if (Object.keys(groupedProducts).length === 0) {
    return <div className="col-12 text-center py-5"><h4 className="text-muted">Không tìm thấy sản phẩm nào!</h4></div>;
  }

  return (
    <div>
      {Object.keys(groupedProducts).map((category) => (
        <div key={category} className="mb-5">
          <h4 className="fw-bold text-dark mb-4 pb-2 border-bottom border-2 border-primary d-inline-block">
            <span className="text-primary me-2">|</span> Danh mục: {category}
          </h4>
          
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
      ))}
    </div>
  );
};

export default ProductGrid;