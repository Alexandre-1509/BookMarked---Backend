import { v4 } from "uuid";
import Collection from "../models/Collection.js";
import Book from "../models/Book.js";
import User from "../models/User.js";

export class CollectionRepository {
  static async FindCollectionByName(name) {
    return await Collection.findOne({
      where: {
        name: name,
      },
      attributes: ["id", "name", "description", "user_id"],
      include: {
        model: User,
        as: "user",
        attributes: ["id", "name", "email", "password"],
      },
    });
  }

  static async FindCollectionById(id) {
    return await Collection.findByPk(id, {
      attributes: ["id", "name", "description", "user_id"],
    });
  }

  static async FindAllCollections(id) {
    return await Collection.findAll({
      where: {
        user_id: id,
      },
      attributes: ["id", "name", "description", "user_id"],
      include: {
        model: Book,
        as: "book",
        attributes: ["id", "title", "author", "isbn", "path", "url"],
        through: {
          attributes: [],
        },
      },
    });
  }

  static async CreateCollection(data, userId) {
    return await Collection.create({
      id: v4(),
      ...data,
      user_id: userId,
    });
  }
}
