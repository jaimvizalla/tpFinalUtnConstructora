import { z } from 'zod';

export const createObraSchema = z.object({
    nombre: z.string().min(3, {message: 'El nombre debe tener al menos 3 caracteres'}),
    ubicacion: z.string().min(1, {message: 'La ubicacion es obligatoria'}),
    presupuesto: z.number().positive({message: 'El presupuesto debe ser un numero mayor a 0'})
});