import { Obra } from '../models/obra.model.js';
import { successResponse, errorResponse } from '../utils/responses.js';

export const createObra = async (req, res) => {
    try{
        const newObra = await Obra.create({
            ...req.body, //del body, tomo cada par y los coloco para crear obra(zod elimina lo que no valida).
            user: req.user.id
        });

        return successResponse(res, 201, newObra, 'Obra creada exitosamente');
    }catch (error) {
        return errorResponse(res,500, error.message, 'Error al crear la obra');
    }
};

export const getObras = async (req, res) => {
    try{
        const obras = await Obra.find({ user: req.user.id });

        return successResponse(res, 200, obras, 'Obras obtenidas correctamente');
    }catch(error){
        return errorResponse(res, 500, error.message, 'Error al obtener las obras');
    }
};
