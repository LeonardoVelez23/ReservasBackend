import { DataTypes } from "sequelize";
import { sequelize } from "../db/conexion.js";

export const ReservaModel = sequelize.define("Reserva", {
    id: {
        autoIncrement: true,
        primaryKey: true,
        type: DataTypes.INTEGER,
    },
    nombre_responsable: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    correo_responsable: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            isEmail: true
        }
    },
    aula: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    fecha_reserva: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    hora_inicio: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    hora_finalizacion: {
        type: DataTypes.TIME,
        allowNull: false,
    },
    motivo: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    cantidad_participantes: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },
    estado: {
        type: DataTypes.ENUM('pendiente', 'aprobada', 'cancelada'),
        defaultValue: 'pendiente',
        allowNull: false,
    },
    fecha_creacion: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
    }
}, {
    timestamps: false,
    tableName: 'reservas'
});
