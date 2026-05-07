import { jest } from "@jest/globals";
import CategoryService from "../application/use-cases/category.service.js";

const mockRepository = {
    save: jest.fn(),
    findByUserId: jest.fn(),
    findById: jest.fn(),
    update: jest.fn(),
    delete: jest.fn()
};

const categoryService = new CategoryService(mockRepository);

describe("CategoryService", () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test("debe crear una categoría exitosamente", async () => {
        const data = { name: "Ideas", userId: "user123" };
        const expected = { id: 1, name: "Ideas", userId: "user123" };
        mockRepository.save.mockResolvedValue(expected);
        const result = await categoryService.createCategory(data);
        expect(mockRepository.save).toHaveBeenCalledTimes(1);
        expect(result).toEqual(expected);
    });

    test("debe lanzar error si no se proporciona nombre", async () => {
        const data = { userId: "user123" };
        await expect(categoryService.createCategory(data))
            .rejects.toThrow("Name is required");
    });

    test("debe obtener categorías por userId", async () => {
        const categories = [{ id: 1, name: "Ideas", userId: "user123" }];
        mockRepository.findByUserId.mockResolvedValue(categories);
        const result = await categoryService.getCategoriesByUser("user123");
        expect(mockRepository.findByUserId).toHaveBeenCalledWith("user123");
        expect(result).toEqual(categories);
    });

    test("debe eliminar una categoría exitosamente", async () => {
        const category = { id: 1, name: "Ideas", userId: "user123" };
        mockRepository.delete.mockResolvedValue(category);
        const result = await categoryService.deleteCategory(1);
        expect(mockRepository.delete).toHaveBeenCalledWith(1);
        expect(result).toEqual(category);
    });

    test("debe lanzar error si la categoría no existe al eliminar", async () => {
        mockRepository.delete.mockResolvedValue(null);
        await expect(categoryService.deleteCategory(999))
            .rejects.toThrow("Category not found");
    });

    test("debe lanzar error si no se proporciona nombre al actualizar", async () => {
        await expect(categoryService.updateCategory(1, {}))
            .rejects.toThrow("Name is required");
    });
});