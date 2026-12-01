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

export const updateObra = async (req, res) => {
    try{
        const obra = await Obra.findOneAndUpdate(
            { _id: req.params.id, user: req.user.id },
        req.body,
        {new: true}
    );
    
    if(!obra){
        return errorResponse(res, 404, null, 'Obra no encontrada o no tenes permiso');
    }

    return successResponse(res, 200, obra, 'Obra actualizada correctamente');
    } catch(error){
        return errorResponse(res, 500, error.message, 'Error al actualizar la obra');
    }
}

export const deleteObra = async (req, res) => {
    try {
        const obra = await Obra.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!obra){
            return errorResponse(res, 404, null, 'Obra no encontrada o no tenes permiso');
        }

        return successResponse(res, 200, null, 'Obra eliminada correctamente');
    }catch(error){
        return errorResponse(res, 500, error.message, 'Error al eliminar la obra');
    }
};

export const avanzarObra = async (req, res) => {
    try {
        const { id } = req.params;
        const { avance } = req.body;

        const obra = await Obra.findOne({ _id: id, user: req.user.id });

        if (!obra){
            return errorResponse(res, 404, null, 'Obra no encontrada o no pertenece al usuario');
        }

        if(obra.estado === 'FINALIZADA' || obra.porcentajeAvance === 100){
            return errorResponse(res, 400, null, 'La obra ya se enbcuentra finalizada');
        }

        const nuevoAvance = obra.porcentajeAvance + avance;
        if(nuevoAvance > 100){
            const falta = 100- obra.porcentajeAvance;
            return errorResponse(res, 400, null, `Demasiado avance. La obra esta al ${obra.porcentajeAvance}% y solo falta un ${falta}%`);
        }

        obra.porcentajeAvance = nuevoAvance;
        if(obra.porcentajeAvance === 100) {
            obra.estado = 'FINALIZADA';
        }

        await obra.save();

        return successResponse(
            res,
            200,
            obra,
            obra.estado === 'FINALIZADA' ? '!Obra completada al 100% y finalizada con exito!'
            : `Avance registrado. Actualmente la obra esta al ${obra.porcentajeAvance}%`
        );

    }catch(error){
        return errorResponse(res, 500, error.message, 'Error al actualizar el avance');
    }
};