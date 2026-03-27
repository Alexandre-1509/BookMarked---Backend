import Sequelize, { Model } from "sequelize";

class Collection extends Model {
  static init(sequelize) {
    super.init(
      {
        name: Sequelize.STRING,
        description: Sequelize.STRING,
      },
      {
        sequelize,
        tableName: "collections",
      },
    );
    return this;
  }

  static associate(models) {
    this.belongsTo(models.User, {
      foreignKey: "user_id",
      as: "user",
    });

    this.belongsToMany(models.Book, {
      through: "user_collections",
      foreignKey: "collection_id",
      as: "book",
    });
  }
}

export default Collection;
