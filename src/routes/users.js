import { Router } from 'express';
import { loginUser, registerUser } from '../controllers/users.js';

const usersRouter = Router();

usersRouter.use((req, res, next) => {
  console.log(`Request method: ${req.method}, Request URL: ${req.originalUrl}`);
  next();
});

// Rutas de usuarios
usersRouter.post('/register', registerUser); 
usersRouter.post('/login', loginUser);       

export default usersRouter;