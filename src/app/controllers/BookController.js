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

  async sendFeedBack(req, res) {
    const userId = req.userId;
    const bookId = req.params.id;
    const feedBackData = req.body;

    const feedBack = await BookService.postFeedBack(
      userId,
      bookId,
      feedBackData,
    );

    return res.status(201).json(feedBack);
    try {
    } catch (error) {
      return res.status(404).json({ error: error.message });
    }
  }

  async showFeedBacks(req, res) {
    const bookId = req.params.id;

    const feedBacks = await BookService.showFeedBacks(bookId);

    return res.status(200).json(feedBacks);
  }
}

export default new BookController();
