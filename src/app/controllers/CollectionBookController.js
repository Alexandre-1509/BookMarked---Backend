import CollectionBookService from "../services/CollectionBookService.js";

class CollectionBookController {
  async store(req, res) {
    try {
      const { collection_id, book_id } = req.body;

      const bookCollection = await CollectionBookService.addBookInCollection(
        collection_id,
        book_id,
      );

      return res.status(201).json(bookCollection);
    } catch (error) {
      return res.status(400).json({ error: error.message });
    }
  }
}

export default new CollectionBookController();
