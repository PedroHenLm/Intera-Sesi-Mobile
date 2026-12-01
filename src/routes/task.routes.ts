import { Router } from 'express';
import { taskController } from '../controllers/task.controller.js';
import { validate } from '../middlewares/validate.js';
import { taskIdSchema, createTaskSchema, updateTaskSchema } from '../validators/task.validator.js';

export const taskRouter = Router();

taskRouter.get('/listTask', taskController.list);

taskRouter.get('/listTask/:id', taskController.getById);

taskRouter.get('/listTaskRole/:role', taskController.getByRole)

taskRouter.post('/newTask/:id', validate(createTaskSchema, 'body'), taskController.create);

taskRouter.patch('/updateTask/:id', validate(updateTaskSchema, 'body'), taskController.update);

taskRouter.delete('/deleteTask/:id', taskController.delete);

taskRouter.patch('/close/:id', taskController.close)
