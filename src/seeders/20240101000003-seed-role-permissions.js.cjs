module.exports = {
  async up(queryInterface) {
    await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS=0");

    // Superadmin: todos los permisos
    const allPermissions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30];

    // Admin: todos excepto settings.update y reportes limitados
    const adminPermissions = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26];

    // Vendor: gestión de productos y categorías, ver órdenes
    const vendorPermissions = [1, 4, 9, 10, 11, 12, 13, 14, 15, 16, 17, 20, 21, 22];

    // Customer: ver productos, gestionar sus pedidos
    const customerPermissions = [9, 17, 18, 19, 21, 23, 24, 25];

    // Guest: solo lectura de productos
    const guestPermissions = [9, 13, 17, 25];

    // Superadmin (role_id: 1)
    for (const permission_id of allPermissions) {
      await queryInterface.bulkInsert("role_permissions", [{
        role_id: 1,
        permission_id,
        created_at: new Date(),
        updated_at: new Date(),
      }]);
    }

    // Admin (role_id: 2)
    for (const permission_id of adminPermissions) {
      await queryInterface.bulkInsert("role_permissions", [{
        role_id: 2,
        permission_id,
        created_at: new Date(),
        updated_at: new Date(),
      }]);
    }

    // Vendor (role_id: 3)
    for (const permission_id of vendorPermissions) {
      await queryInterface.bulkInsert("role_permissions", [{
        role_id: 3,
        permission_id,
        created_at: new Date(),
        updated_at: new Date(),
      }]);
    }

    // Customer (role_id: 4)
    for (const permission_id of customerPermissions) {
      await queryInterface.bulkInsert("role_permissions", [{
        role_id: 4,
        permission_id,
        created_at: new Date(),
        updated_at: new Date(),
      }]);
    }

    // Guest (role_id: 5)
    for (const permission_id of guestPermissions) {
      await queryInterface.bulkInsert("role_permissions", [{
        role_id: 5,
        permission_id,
        created_at: new Date(),
        updated_at: new Date(),
      }]);
    }

    await queryInterface.sequelize.query("SET FOREIGN_KEY_CHECKS=1");
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("role_permissions", null, {});
  },
};