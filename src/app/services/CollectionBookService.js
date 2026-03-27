import { CollectionRepository } from "../repositories/CollectionRepository.js";
import { BookRepository } from "../repositories/BookRepository.js";

class CollectionBookService {
  async addBookInCollection(collection_id, book_id) {
    const collection =
      await CollectionRepository.FindCollectionById(collection_id);

    if (!collection) {
      throw new Error("Coleção não encontrada");
    }

    const book = await BookRepository.FindBookById(book_id);

    if (!book) {
      throw new Error("Livro não encontrado");
    }

    collection.addBook(book);

    return collection;
  }
}

export default new CollectionBookService();
