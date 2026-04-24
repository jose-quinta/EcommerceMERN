import { describe, it, expect, vi, beforeEach } from "vitest";
import CategoryService from "../../services/category.service";

vi.mock("../../models/category.model", () => ({
  default: {
    findAll: vi.fn(),
    findByPk: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    destroy: vi.fn(),
  },
}));

describe("CategoryService", () => {
  let categoryService: CategoryService;
  const mockCategory = { id: 1, name: "Electronics", update: vi.fn(), destroy: vi.fn() };

  beforeEach(() => {
    categoryService = new CategoryService();
    vi.clearAllMocks();
  });

  describe("getCategories", () => {
    it("should return all categories", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findAll as ReturnType<typeof vi.fn>).mockResolvedValue([mockCategory]);

      const result = await categoryService.getCategories();

      expect(result).toEqual([mockCategory]);
    });
  });

  describe("getCategoryById", () => {
    it("should return category by id", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockCategory);

      const result = await categoryService.getCategoryById(1);

      expect(result).toEqual(mockCategory);
    });

    it("should return null for non-existent category", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await categoryService.getCategoryById(999);

      expect(result).toBeNull();
    });
  });

  describe("getCategoryByName", () => {
    it("should return category by name", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findOne as ReturnType<typeof vi.fn>).mockResolvedValue(mockCategory);

      const result = await categoryService.getCategoryByName("Electronics");

      expect(result).toEqual(mockCategory);
    });
  });

  describe("createCategory", () => {
    it("should create a category", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.create as ReturnType<typeof vi.fn>).mockResolvedValue(mockCategory);

      const result = await categoryService.createCategory({ name: "Books", description: "Book category" });

      expect(result).toEqual(mockCategory);
    });
  });

  describe("updateCategory", () => {
    it("should update category", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(mockCategory);

      const result = await categoryService.updateCategory(1, { name: "Tech" });

      expect(mockCategory.update).toHaveBeenCalledWith({ name: "Tech" });
    });

    it("should return null if category not found", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.findByPk as ReturnType<typeof vi.fn>).mockResolvedValue(null);

      const result = await categoryService.updateCategory(999, { name: "Tech" });

      expect(result).toBeNull();
    });
  });

  describe("deleteCategory", () => {
    it("should delete category", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(1);

      const result = await categoryService.deleteCategory(1);

      expect(result).toBe(true);
    });

    it("should return false if category not deleted", async () => {
      const Category = await import("../../models/category.model");
      (Category.default.destroy as ReturnType<typeof vi.fn>).mockResolvedValue(0);

      const result = await categoryService.deleteCategory(999);

      expect(result).toBe(false);
    });
  });
});