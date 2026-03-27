import BookService from "../services/BookService.js";

class BookController {
  async store(req, res) {
    try {
      const data = req.body;
      const { filename } = req.file;

      const book = await BookService.registerBook(data, filename);

      return res.status(201).json(book);
    } catch (error) {
      return res.status(409).json({ error: error.message });
    }
  }

  async index(req, res) {
    try {
      const books = await BookService.listBooks();

      return res.status(200).json(books);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      const bookId = req.params.id;

      const book = await BookService.deleteBook(bookId);

      return res.status(200).json(book);
    } catch (error) {
      return response.status(404).json({ error: error.message });
    }
  }
}

export default new BookController();
