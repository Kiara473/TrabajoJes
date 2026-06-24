import mongoose from 'mongoose';
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { test } from "./backend/controllers/empresa.controller.js";

dotenv.config();
mongoose.connect(process.env.url_bd)
.then(() => console.log('Todo jala chido en la base de datos'))
.catch((error) => console.error('No esta jalando esta madre'));

const app = express();
app.use(cors());

app.listen(4000, () => console.log('Esta jalando el servidor, no escucha borroso'));

test();