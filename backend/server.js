const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;
app.use(cors());
app.use(express.json());

const dataFilePath = path.join(__dirname, "products.json");

const readData = () => {
  try {
    const data = fs.readFileSync(dataFilePath, "utf8");
    return JSON.parse(data);
  } catch (error) {
    console.error("Lỗi đọc file:", error);
    return [];
  }
};

const writeData = (data) => {
  try {
    fs.writeFileSync(dataFilePath, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Lỗi ghi file:", error);
  }
};

// --- API ENDPOINTS ---

// GET /products - Trả về danh sách tất cả sản phẩm (Có hỗ trợ Filter và Search)
app.get("/products", (req, res) => {
  let products = readData();

  // Lấy query từ URL
  const { category, search } = req.query;
  if (category) {
    products = products.filter(
      (p) => p.category.toLowerCase() === category.toLowerCase(),
    );
  }
  if (search) {
    products = products.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()),
    );
  }
  res.json(products);
});

app.get("/products/:id", (req, res) => {
  const products = readData();
  const productId = parseInt(req.params.id);
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm" });
  }
  res.json(product);
});

// POST /products - Thêm sản phẩm mới
app.post("/products", (req, res) => {
  const products = readData();
  const { name, category, price, image, stock } = req.body;

  if (
    !name ||
    !category ||
    price === undefined ||
    !image ||
    stock === undefined
  ) {
    return res
      .status(400)
      .json({ message: "Vui lòng điền đầy đủ thông tin sản phẩm" });
  }

  if (price <= 0) {
    return res
      .status(400)
      .json({ message: "Giá sản phẩm (price) phải lớn hơn 0" });
  }
  if (stock < 0) {
    return res
      .status(400)
      .json({ message: "Số lượng (stock) phải lớn hơn hoặc bằng 0" });
  }

  const newId =
    products.length > 0 ? Math.max(...products.map((p) => p.id)) + 1 : 1;

  const newProduct = {
    id: newId,
    name,
    category,
    price,
    image,
    stock,
  };

  products.push(newProduct);
  writeData(products);

  res.status(201).json(newProduct);
});

// PUT /products/:id - Cập nhật sản phẩm
app.put("/products/:id", (req, res) => {
  const products = readData();
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === productId);
  if (productIndex === -1) {
    return res
      .status(404)
      .json({ message: "Không tìm thấy sản phẩm để cập nhật" });
  }

  const { name, category, price, image, stock } = req.body;
  const updatedProduct = {
    ...products[productIndex],
    name: name !== undefined ? name : products[productIndex].name,
    category:
      category !== undefined ? category : products[productIndex].category,
    price: price !== undefined ? price : products[productIndex].price,
    image: image !== undefined ? image : products[productIndex].image,
    stock: stock !== undefined ? stock : products[productIndex].stock,
  };

  if (updatedProduct.price <= 0) {
    return res
      .status(400)
      .json({ message: "Giá sản phẩm (price) phải lớn hơn 0" });
  }
  if (updatedProduct.stock < 0) {
    return res
      .status(400)
      .json({ message: "Số lượng (stock) phải lớn hơn hoặc bằng 0" });
  }

  products[productIndex] = updatedProduct;
  writeData(products);

  res.json(updatedProduct);
});

// DELETE /products/:id - Xóa sản phẩm
app.delete("/products/:id", (req, res) => {
  const products = readData();
  const productId = parseInt(req.params.id);
  const productIndex = products.findIndex((p) => p.id === productId);

  if (productIndex === -1) {
    return res.status(404).json({ message: "Không tìm thấy sản phẩm để xóa" });
  }

  products.splice(productIndex, 1);
  writeData(products);

  res.json({ message: "Xóa sản phẩm thành công" });
});

app.listen(PORT, () => {
  console.log(`Backend server đang chạy tại http://localhost:${PORT}`);
});
