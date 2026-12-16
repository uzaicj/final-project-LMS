
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import type { RequestHandler } from 'express';

import User from '../models/User.js';

// Registro
export const signup: RequestHandler = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // Comprobar si el correo ya está registrado
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      res.status(409).json({
        message: 'Este correo electrónico ya está registrado. Intenta iniciar sesión.',
      });
      return;
    }

    // Generar el hash de la contraseña
    const hashedPassword = await bcrypt.hash(password, 10);

    // Crear el usuario en MongoDB
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Inicio de sesión
export const signin: RequestHandler = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Buscar al usuario y recuperar su hash
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      res.status(401).json({
        message: 'Correo o contraseña incorrectos.',
      });
      return;
    }

    // Comparar la contraseña con el hash almacenado
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      res.status(401).json({
        message: 'Correo o contraseña incorrectos.',
      });
      return;
    }

    // Generar el token JWT
    const JWT_SECRET = process.env.JWT_SECRET;

    if (!JWT_SECRET) {
      throw new Error('JWT_SECRET no está definida.');
    }

    const token = jwt.sign(
      { _id: user._id.toString() },
      JWT_SECRET,
      { expiresIn: '7d' },
    );

    res.status(200).json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    next(error);
  }
};
