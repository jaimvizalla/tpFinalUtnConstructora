import { z } from 'zod';

export const createObraSchema = z.object({
    nombre: z.string().min(3, {message: 'El nombre debe tener al menos 3 caracteres'}),
    ubicacion: z.string().min(1, {message: 'La ubicacion es obligatoria'}),
    presupuesto: z.number().positive({message: 'El presupuesto debe ser un numero mayor a 0'})
});

export const updateObraSchema =createObraSchema.partial();

export const updateAvanceSchema = z.object({
    avance: z.number({ required_error: 'El avance es obligatorio' })
    .min(1,{ message: 'El incremento de avance debe ser al menos 1%' })
    .max(100,{ message: 'El avance no puede superar el 100%'})
});