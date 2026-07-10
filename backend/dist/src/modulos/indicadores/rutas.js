"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const controlador_1 = require("./controlador");
const autenticacion_1 = require("../../middleware/autenticacion");
const enrutador = (0, express_1.Router)();
// GET /api/indicadores - Protegido por JWT (requiere estar autenticado)
enrutador.get('/', autenticacion_1.verificarToken, controlador_1.obtenerIndicadores);
exports.default = enrutador;
//# sourceMappingURL=rutas.js.map