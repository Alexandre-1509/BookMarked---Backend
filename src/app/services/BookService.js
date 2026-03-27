import { BookRepository } from "../repositories/BookRepository.js";

class BookService {
  async registerBook(data, filename) {
    const bookAlreadyRegistered = await BookRepository.FindBookByTitle(
      data.title,
    );

    if (bookAlreadyRegistered) {
      throw new Error("Já existe esse livro cadastrado");
    }

    const book = await BookRepository.CreateBook(data, filename);

    return book;
  }

  async listBooks() {
    const books = await BookRepository.FindAllBooks();

    if (books < 1) {
      return "Sem livros cadastrados!";
    }

    return books;
  }

  async deleteBook(bookId) {
    const book = await BookRepository.FindBookById(bookId);

    if (!book) {
      throw new Error("Livro não encontrado!");
    }

    book.destroy();

    return book;
  }
}

export default new BookService();
