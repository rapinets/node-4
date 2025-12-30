import Book from '../models/Book.js'

class BooksController {
  static getAll(req, res) {
    try {
      let books = Book.loadList()

      const { year, author } = req.query

      if (author) {
        books = books.filter(book => book.author.toLowerCase().includes(author.toLowerCase()))
      }

      if (year) {
        books = books.filter(book => book.year === Number(year))
      }
      res.render('books/booksList', {
        title: 'Books list',
        books
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Data loading error ',
        error,
      })
    }


  }

  static getById(req, res) {
    try {
      const book = Book.loadById(req.params.id)
      res.render('books/bookDetail', {
        title: 'Book information',
        book
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error loading book information ',
        error,
      })
    }
  }

  static getForm(req, res) {
    try {
      const book = req.params.id ? Book.loadById(req.params.id) : {}
      res.render('books/bookForm', {
        title: 'Book manager',
        book
      })
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error loading book information ',
        error,
      })
    }
  }

  static create(req, res) {
    try {
      Book.addNew(req.body)
      res.redirect('/books')
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error saving book ',
        error,
      })
    }
  }

  static update(req, res) {
    try {
      Book.update(req.params.id, req.body)
      res.redirect('/books')
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error saving book ',
        error,
      })
    }
  }

  static deleteById(req, res) {
    try {
      Book.deleteById(req.body.id)
      res.status(204).end()
    } catch (error) {
      res.status(500).render('error', {
        message: 'Error deleting book ',
        error,
      })
    }
  }
}

export default BooksController