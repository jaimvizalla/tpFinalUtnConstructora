import { Router } from 'express';
import { createObra,getObras } from '../controllers/obra.controller.js';
import { validate } from '../middlewares/validate.middleware.js';
import { createObraSchema } from '../validators/obra.validator.js'
import { authMiddleware } from '../middlewares/auth.middleware.js';

const obraRouter = Router();

obraRouter.use(authMiddleware);

obraRouter.post('/', validate(createObraSchema), createObra);
obraRouter.get('/',getObras);

export default obraRouter;