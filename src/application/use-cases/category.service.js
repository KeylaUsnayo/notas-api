import CategoryEntity from "../../domain/entities/category.entity.js";

export default class CategoryService {
  constructor(categoryRepository) {
    this.categoryRepository = categoryRepository;
  }

  async createCategory(data) {
    if (!data.name) { throw new Error("Name is required");}
    const category = new CategoryEntity(data);
    return await this.categoryRepository.save(category);
  }

  async getCategoriesByUser(userId) {
    return await this.categoryRepository.findByUserId(userId);
  }

  async updateCategory(id, data) {
    if (!data.name) {throw new Error("Name is required");}
    const category = await this.categoryRepository.update(id, data);
    if (!category) throw new Error("Category not found");
    return category;
  }

  async deleteCategory(id) {
    const category = await this.categoryRepository.delete(id);
    if (!category) throw new Error("Category not found");
    return category;
  }
}
