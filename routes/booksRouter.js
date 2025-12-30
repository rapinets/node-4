import { Router } from 'express'
import BooksController from '../controllers/booksController.js';
const router = Router()

/* GET home page. */
router.get('/', BooksController.getAll);

router.get('/create', BooksController.getForm)
router.get('/update/:id', BooksController.getForm)

router.get('/:id', BooksController.getById)

router.post('/create', BooksController.create)
router.post('/update/:id', BooksController.update)

router.delete('/', BooksController.deleteById)

export default router
