import { Router } from 'express';
import { livroModel} from "../models/livroModel.js"

const router = Router()

router.get('/api/livros',listarTodosLivros)

router.post('/api/livros',CadastrarLivro)

router.put('/api/livros/:id',atualizarLivro)

router.delete('/api/livros/:id',deletarLivro)

export default router;