module.exports = {
  async up(queryInterface) {
    await queryInterface.bulkInsert("permissions", [
      // Users
      { name: "users.read", created_at: new Date(), updated_at: new Date() },
      { name: "users.create", created_at: new Date(), updated_at: new Date() },
      { name: "users.update", created_at: new Date(), updated_at: new Date() },
      { name: "users.delete", created_at: new Date(), updated_at: new Date() },

      // Customers
      { name: "customers.read", created_at: new Date(), updated_at: new Date() },
      { name: "customers.create", created_at: new Date(), updated_at: new Date() },
      { name: "customers.update", created_at: new Date(), updated_at: new Date() },
      { name: "customers.delete", created_at: new Date(), updated_at: new Date() },

      // Products
      { name: "products.read", created_at: new Date(), updated_at: new Date() },
      { name: "products.create", created_at: new Date(), updated_at: new Date() },
      { name: "products.update", created_at: new Date(), updated_at: new Date() },
      { name: "products.delete", created_at: new Date(), updated_at: new Date() },

      // Categories
      { name: "categories.read", created_at: new Date(), updated_at: new Date() },
      { name: "categories.create", created_at: new Date(), updated_at: new Date() },
      { name: "categories.update", created_at: new Date(), updated_at: new Date() },
      { name: "categories.delete", created_at: new Date(), updated_at: new Date() },

      // Orders
      { name: "orders.read", created_at: new Date(), updated_at: new Date() },
      { name: "orders.create", created_at: new Date(), updated_at: new Date() },
      { name: "orders.update", created_at: new Date(), updated_at: new Date() },
      { name: "orders.delete", created_at: new Date(), updated_at: new Date() },
      { name: "orders.cancel", created_at: new Date(), updated_at: new Date() },

      // Payments
      { name: "payments.read", created_at: new Date(), updated_at: new Date() },
      { name: "payments.process", created_at: new Date(), updated_at: new Date() },
      { name: "payments.refund", created_at: new Date(), updated_at: new Date() },

      // Reports
      { name: "reports.read", created_at: new Date(), updated_at: new Date() },
      { name: "reports.export", created_at: new Date(), updated_at: new Date() },

      // Settings
      { name: "settings.read", created_at: new Date(), updated_at: new Date() },
      { name: "settings.update", created_at: new Date(), updated_at: new Date() },
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete("permissions", null, {});
  },
};