import User from "../models/usuarios.js";

export async function registerUser(req, res, next) {
  try {
    const { username, password, photo } = req.body;

    if (!username || !password) {
      const error = new Error(`Las propiedades username y password son obligatorias`);
      error.status = 400;
      return next(error);
    }

    const existingUser = await User.findOne({ username });
    if (existingUser) {
      const error = new Error(`El usuario ${username} ya existe`);
      error.status = 400;
      return next(error);
    }

    const newUser = new User({ username, password, profilePic: photo || '' });
    const savedUser = await newUser.save();

    if (!savedUser) {
      const error = new Error('Error al guardar el usuario');
      error.status = 500;
      return next(error);
    }

    return res.status(201).json({ message: "Usuario creado", savedUser });
  } catch (er) {
    const error = new Error('Error al agregar el usuario a la base de datos');
    error.status = 500;
    return next(error);
  }
}


export async function loginUser(req, res, next) {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      const error = new Error('Las propiedades username y password son obligatorias');
      error.status = 400;
      return next(error);
    }

 
    const user = await User.findOne({ username, password });

    if (!user) {
      const error = new Error('Usuario o contraseña incorrectos');
      error.status = 400;
      return next(error);
    }

    return res.status(200).json(user);
  } catch (er) {
    const error = new Error('Error al iniciar sesión');
    error.status = 500;
    return next(error);
  }
}