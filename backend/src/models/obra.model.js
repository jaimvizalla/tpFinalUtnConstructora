import mongoose from 'mongoose'
import { string } from 'zod/v4';

const obraSchema = new mongoose.Schema(
    {
        nombre:{
            type: String,
            required: true,
            trim: true
        },
        ubicacion: {
            type: String,
            required: true,
            trim: true
        },
        presupuesto: {
            type: Number,
            required: true
        },
        porcentajeAvance: {
            type: Number,
            default:0,
            min: 0,
            max: 100
        },
        estado: {
            type: String,
            enum: ['EN_PROGRESO', 'FINALIZADA'],
            default: 'EN_PROGRESO'
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        versionKey: false,
        timestamps: true
    }
);

export const Obra = mongoose.model('Obra', obraSchema);