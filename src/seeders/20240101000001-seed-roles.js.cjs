module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("roles", [
      {
        name: "superadmin",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "admin",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "vendor",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "customer",
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        name: "guest",
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("roles", null, {});
  },
};