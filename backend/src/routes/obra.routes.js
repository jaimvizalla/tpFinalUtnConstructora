import { Router } from 'express';
import { createObra,getObras, updateObra, deleteObra, avanzarObra } from '../controllers/obra.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createObraSchema, updateObraSchema, updateAvanceSchema } from '../validators/obra.validator.js'
import { authMiddleware } from '../middlewares/auth.middleware.js';

const obraRouter = Router();

obraRouter.use(authMiddleware);

obraRouter.post('/', validate(createObraSchema), createObra);
obraRouter.get('/',getObras);

obraRouter.patch('/:id', validate(updateObraSchema), updateObra);
obraRouter.delete('/:id', deleteObra);
obraRouter.patch('/:id/avance', validate(updateAvanceSchema), avanzarObra);

export default obraRouter;