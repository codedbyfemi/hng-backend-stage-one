import { Router } from 'express';
import { StringController } from '../controller/stringController';
import { StringService } from '../services/stringService';

const router = Router();
const stringService = new StringService();
const stringController = new StringController(stringService);

router.post('/strings', stringController.createString);
router.get('/strings/:string_value', stringController.getString);
router.get('/strings', stringController.getAllStrings);
router.delete('/strings/:string_value', stringController.deleteString);

export default router;
