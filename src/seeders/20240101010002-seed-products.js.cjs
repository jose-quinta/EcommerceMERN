module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // Productos de ejemplo
    const products = [
      // Smartphones (sub_category_id: 1)
      { name: "iPhone 15 Pro", description: "Último smartphone de Apple con chip A17 Pro", price: 999.99, stock: 50, sku: "IPH15PRO", status: "active", sub_category_id: 1 },
      { name: "Samsung Galaxy S24", description: "Smartphone Android con IA integrada", price: 799.99, stock: 75, sku: "SGS24", status: "active", sub_category_id: 1 },
      { name: "Google Pixel 8", description: "La mejor cámara en un smartphone", price: 699.99, stock: 30, sku: "GPX8", status: "active", sub_category_id: 1 },

      // Laptops (sub_category_id: 2)
      { name: "MacBook Pro 14", description: "Laptop profesional con chip M3", price: 1999.99, stock: 25, sku: "MBP14", status: "active", sub_category_id: 2 },
      { name: "Dell XPS 15", description: "Laptop premium con pantalla 4K", price: 1299.99, stock: 40, sku: "DELLXPS15", status: "active", sub_category_id: 2 },
      { name: "ThinkPad X1 Carbon", description: "Laptop empresarial ultraligera", price: 1499.99, stock: 20, sku: "TPX1C", status: "active", sub_category_id: 2 },

      // Audio (sub_category_id: 3)
      { name: "AirPods Pro", description: "Auriculares con cancelación de ruido", price: 249.99, stock: 100, sku: "APP2", status: "active", sub_category_id: 3 },
      { name: "Sony WH-1000XM5", description: "Auriculares premium wireless", price: 349.99, stock: 60, sku: "SNY1000XM5", status: "active", sub_category_id: 3 },

      // Ropa Hombre (sub_category_id: 4)
      { name: "Camisa Formal Blanca", description: "Camisa de algodón para oficina", price: 49.99, stock: 200, sku: "CFMBLA", status: "active", sub_category_id: 4 },
      { name: "Pantalón Jeans Classic", description: "Jeans clásico azul oscuro", price: 59.99, stock: 150, sku: "PJC", status: "active", sub_category_id: 4 },

      // Ropa Mujer (sub_category_id: 5)
      { name: "Vestido Elegante Negro", description: "Vestido para ocasiones especiales", price: 89.99, stock: 80, sku: "VEN", status: "active", sub_category_id: 5 },
      { name: "Blusa de Seda", description: "Blusa elegante de seda natural", price: 69.99, stock: 100, sku: "BSEDA", status: "active", sub_category_id: 5 },

      // Muebles (sub_category_id: 7)
      { name: "Escritorio Moderno", description: "Escritorio con patas de acero", price: 299.99, stock: 30, sku: "ESCMOD", status: "active", sub_category_id: 7 },
      { name: "Silla Ergonómica", description: "Silla de oficina ergonómica premium", price: 399.99, stock: 25, sku: "SERGO", status: "active", sub_category_id: 7 },

      // Cocina (sub_category_id: 8)
      { name: "Juego de Ollas", description: "Set de 10 piezas de acero inoxidable", price: 149.99, stock: 50, sku: "JDO10", status: "active", sub_category_id: 8 },
      { name: "Batidora Profesional", description: "Batidora de pedestal 5L", price: 129.99, stock: 40, sku: "BATP5L", status: "active", sub_category_id: 8 },

      // Fitness (sub_category_id: 9)
      { name: "Bicicleta Estática", description: "Bicicleta magnética con monitor", price: 449.99, stock: 20, sku: "BICEST", status: "active", sub_category_id: 9 },
      { name: " Mancuernas 20kg", description: "Set de mancuernas ajustables", price: 199.99, stock: 60, sku: "MANC20", status: "active", sub_category_id: 9 },
    ];

    for (const product of products) {
      await queryInterface.bulkInsert("sub_category_items", [{
        ...product,
        created_at: now,
        updated_at: now,
      }]);
    }
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("sub_category_items", null, {});
  },
};