import Sequelize, { Model } from "sequelize";

class Book extends Model {
  static init(sequelize) {
    super.init(
      {
        title: Sequelize.STRING,
        author: Sequelize.STRING,
        isbn: Sequelize.INTEGER,
        path: Sequelize.STRING,
        url: {
          type: Sequelize.VIRTUAL,
          get() {
            return `http://localhost:3000/cover-file/${this.path}`;
          },
        },
      },
      {
        sequelize,
        tableName: "books",
      },
    );
    return this;
  }

  static associate(models) {
    this.belongsToMany(models.Collection, {
      through: "user_collections",
      foreignKey: "book_id",
      as: "collection",
    });
  }
}

export default Book;
