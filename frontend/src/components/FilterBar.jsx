const FilterBar = ({ 
  searchTerm, setSearchTerm, 
  filterCategory, setFilterCategory, 
  handleClearFilter, setIsAdding 
}) => {
  return (
    <div className="bg-white p-3 rounded-4 shadow-sm mb-5 border">
      <div className="row g-2 align-items-center">
        <div className="col-md-5">
          <div className="input-group">
            <span className="input-group-text bg-transparent border-end-0">🔍</span>
            <input 
              type="text" 
              className="form-control border-start-0 ps-0" 
              placeholder="Tìm tên sản phẩm..." 
              value={searchTerm} 
              onChange={(e) => setSearchTerm(e.target.value)} 
            />
          </div>
        </div>
        <div className="col-md-4">
          <select 
            className="form-select border-0 bg-light" 
            value={filterCategory} 
            onChange={(e) => setFilterCategory(e.target.value)}
          >
            <option value="">Tất cả danh mục</option>
            <option value="Phone">Điện thoại (Phone)</option>
            <option value="Laptop">Máy tính xách tay (Laptop)</option>
            <option value="Tablet">Máy tính bảng (Tablet)</option>
            <option value="Audio">Âm thanh (Audio)</option>
            <option value="Smartwatch">Đồng hồ thông minh (Smartwatch)</option>
          </select>
        </div>
        <div className="col-md-3">
          <button className="btn btn-light w-100 text-muted" onClick={handleClearFilter}>
            Làm mới bộ lọc
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterBar;