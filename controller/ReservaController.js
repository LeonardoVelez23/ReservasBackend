import { ReservaModel } from "../models/ReservaModel.js";

// Consultar todas las reservas (con filtro opcional por estado)
export const getAllReservas = async (req, res) => {
    try {
        const { estado } = req.query;
        let queryOptions = {};
        
        if (estado) {
            queryOptions.where = { estado };
        }
        
        const reservas = await ReservaModel.findAll(queryOptions);
        res.json(reservas);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Consultar una reserva por ID
export const getReservaById = async (req, res) => {
    const { id } = req.params;
    try {
        const reserva = await ReservaModel.findByPk(id);
        if (!reserva) {
            return res.status(404).json({ message: "Reserva no encontrada" });
        }
        res.json(reserva);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Registrar una nueva reserva
export const createReserva = async (req, res) => {
    try {
        const {
            nombre_responsable,
            correo_responsable,
            aula,
            fecha_reserva,
            hora_inicio,
            hora_finalizacion,
            motivo,
            cantidad_participantes,
            estado
        } = req.body;

        const nuevaReserva = await ReservaModel.create({
            nombre_responsable,
            correo_responsable,
            aula,
            fecha_reserva,
            hora_inicio,
            hora_finalizacion,
            motivo,
            cantidad_participantes,
            estado // Sequelize defaults this to 'pendiente' if undefined
        });

        res.status(201).json(nuevaReserva);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Actualizar la información de una reserva
export const updateReserva = async (req, res) => {
    const { id } = req.params;
    try {
        const reserva = await ReservaModel.findByPk(id);
        if (!reserva) {
            return res.status(404).json({ message: "Reserva no encontrada" });
        }

        const {
            nombre_responsable,
            correo_responsable,
            aula,
            fecha_reserva,
            hora_inicio,
            hora_finalizacion,
            motivo,
            cantidad_participantes,
            estado
        } = req.body;

        // Actualizar campos
        if (nombre_responsable !== undefined) reserva.nombre_responsable = nombre_responsable;
        if (correo_responsable !== undefined) reserva.correo_responsable = correo_responsable;
        if (aula !== undefined) reserva.aula = aula;
        if (fecha_reserva !== undefined) reserva.fecha_reserva = fecha_reserva;
        if (hora_inicio !== undefined) reserva.hora_inicio = hora_inicio;
        if (hora_finalizacion !== undefined) reserva.hora_finalizacion = hora_finalizacion;
        if (motivo !== undefined) reserva.motivo = motivo;
        if (cantidad_participantes !== undefined) reserva.cantidad_participantes = cantidad_participantes;
        if (estado !== undefined) reserva.estado = estado;

        await reserva.save();
        res.json(reserva);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Eliminar una reserva
export const deleteReserva = async (req, res) => {
    const { id } = req.params;
    try {
        const reserva = await ReservaModel.findByPk(id);
        if (!reserva) {
            return res.status(404).json({ message: "Reserva no encontrada" });
        }

        await reserva.destroy();
        res.json({ message: "Reserva eliminada correctamente" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
