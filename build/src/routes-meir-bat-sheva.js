"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.appRoutes = appRoutes;
const auth_1 = require("./rotues/auth");
const shared_develope_tools_1 = require("@heloyom/shared-develope-tools");
const health_1 = require("@auth/rotues/health");
const current_user_1 = require("@auth/rotues/current-user");
const seed_1 = require("@auth/rotues/seed");
const BASE_PATH = '/api/v1/auth';
function appRoutes(app) {
    app.use('', (0, health_1.healthRoutes)());
    app.use(BASE_PATH, (0, seed_1.seedRoutes)());
    app.use(BASE_PATH, shared_develope_tools_1.verifyGatewayRequest, (0, auth_1.authRoutes)());
    app.use(BASE_PATH, shared_develope_tools_1.verifyGatewayRequest, (0, current_user_1.currentUserRoutes)());
}
//# sourceMappingURL=routes-meir-bat-sheva.js.map