import Book from "../models/Book.js";
import { v4 } from "uuid";

export class BookRepository {
  static async FindBookById(id) {
    return await Book.findByPk(id, {
      attributes: ["id", "title", "author", "isbn", "path", "url"],
    });
  }

  static async FindBookByTitle(title) {
    return await Book.findOne({
      where: {
        title,
      },
      attributes: ["id", "title", "author", "isbn", "path", "url"],
    });
  }

  static async FindAllBooks() {
    return await Book.findAll({
      attributes: ["id", "title", "author", "isbn", "path", "url"],
    });
  }

  static async CreateBook(data, filename) {
    return await Book.create({
      id: v4(),
      ...data,
      path: filename,
    });
  }
}
