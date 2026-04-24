module.exports = {
  async up(queryInterface) {
    const now = new Date();

    // Categorías principales
    await queryInterface.bulkInsert("categories", [
      { name: "Electrónica", description: "Dispositivos electrónicos y gadgets", created_at: now, updated_at: now },
      { name: "Ropa", description: "Vestimenta y accesorios de moda", created_at: now, updated_at: now },
      { name: "Hogar", description: "Artículos para el hogar y decoración", created_at: now, updated_at: now },
      { name: "Deportes", description: "Equipamiento deportivo y fitness", created_at: now, updated_at: now },
      { name: "Libros", description: "Libros, e-books y material educativo", created_at: now, updated_at: now },
    ]);

    // Subcategorías
    await queryInterface.bulkInsert("sub_categories", [
      // Electrónica (category_id: 1)
      { name: "Smartphones", description: "Teléfonos inteligentes", category_id: 1, created_at: now, updated_at: now },
      { name: "Laptops", description: "Portátiles y computadoras", category_id: 1, created_at: now, updated_at: now },
      { name: "Audio", description: "Auriculares, altavoces y más", category_id: 1, created_at: now, updated_at: now },

      // Ropa (category_id: 2)
      { name: "Hombre", description: "Ropa para hombre", category_id: 2, created_at: now, updated_at: now },
      { name: "Mujer", description: "Ropa para mujer", category_id: 2, created_at: now, updated_at: now },
      { name: "Accesorios", description: "Bolsos, cinturones, sombreros", category_id: 2, created_at: now, updated_at: now },

      // Hogar (category_id: 3)
      { name: "Muebles", description: "Muebles para el hogar", category_id: 3, created_at: now, updated_at: now },
      { name: "Cocina", description: "Utensilios y electrodomésticos de cocina", category_id: 3, created_at: now, updated_at: now },

      // Deportes (category_id: 4)
      { name: "Fitness", description: "Equipamiento de fitness", category_id: 4, created_at: now, updated_at: now },
      { name: "Outdoor", description: "Actividades al aire libre", category_id: 4, created_at: now, updated_at: now },

      // Libros (category_id: 5)
      { name: "Ficción", description: "Novelas y literatura", category_id: 5, created_at: now, updated_at: now },
      { name: "No Ficción", description: "Ensayos y libros informativos", category_id: 5, created_at: now, updated_at: now },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("sub_categories", null, {});
    await queryInterface.bulkDelete("categories", null, {});
  },
};