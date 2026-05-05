import { DataTypes } from "sequelize";
import sequelize from "./connection.js";

const CategoryModel = sequelize.define("Category", {
    name: { type: DataTypes.STRING, allowNull: false },  
    userId: { type: DataTypes.STRING, allowNull: false }
}, { timestamps: true });  

export default class CategoryMySQLRepository {
    async save(categoryEntity) {
          const category = await CategoryModel.create({
            name: categoryEntity.name,
            userId: categoryEntity.userId
        });
        return category.toJSON();
    }
    
    async findByUserId(userId) {
        return await CategoryModel.findAll({ where: { userId } });
    }
    
}