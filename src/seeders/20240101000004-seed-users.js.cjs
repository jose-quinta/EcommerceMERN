const bcrypt = require("bcryptjs");

module.exports = {
  async up(queryInterface) {
    const password = await bcrypt.hash("Admin123!", 10);
    const now = new Date();

    await queryInterface.bulkInsert("users", [
      {
        username: "superadmin",
        hashed_password: password,
        role_id: 1, // superadmin
        token_version: 1,
        created_at: now,
        updated_at: now,
      },
      {
        username: "admin",
        hashed_password: password,
        role_id: 2, // admin
        token_version: 1,
        created_at: now,
        updated_at: now,
      },
      {
        username: "vendor",
        hashed_password: password,
        role_id: 3, // vendor
        token_version: 1,
        created_at: now,
        updated_at: now,
      },
    ]);

    // Crear customers asociados
    await queryInterface.bulkInsert("customers", [
      {
        user_id: 1,
        name: "Super",
        last_name: "Administrador",
        phone: "+1234567890",
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 2,
        name: "Admin",
        last_name: "User",
        phone: "+1234567891",
        created_at: now,
        updated_at: now,
      },
      {
        user_id: 3,
        name: "Vendor",
        last_name: "User",
        phone: "+1234567892",
        created_at: now,
        updated_at: now,
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("customers", null, {});
    await queryInterface.bulkDelete("users", null, {});
  },
};