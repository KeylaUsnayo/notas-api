export default class CategoryController {
    constructor(categoryService) {
        this.categoryService = categoryService;
    }

    createCategory = async (req, res) => {
        const data = req.body;        
        data.userId = req.user.id; 
        try {
            const category= await this.categoryService.createCategory(data);
            res.status(201).json(category); // 201 Created
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    getCategoriesByUserId = async (req, res) => {
        const userId = req.user.id;
        try {
            const categories = await this.categoryService.getCategoriesByUserId(userId);
            res.status(200).json(categories); // 200 OK
        } catch (error) {
            res.status(404).json({ error: error.message });
        }
    }
    
}