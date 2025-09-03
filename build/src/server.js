"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authChannel = void 0;
exports.start = start;
const shared_develope_tools_1 = require("@heloyom/shared-develope-tools");
const config_1 = require("@auth/config");
const express_1 = require("express");
const hpp_1 = __importDefault(require("hpp"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const jsonwebtoken_1 = require("jsonwebtoken");
const compression_1 = __importDefault(require("compression"));
const elasticsearch_1 = require("@auth/elasticsearch");
const node_http_1 = __importDefault(require("node:http"));
const connection_1 = __importDefault(require("@auth/queues/connection"));
const routes_1 = require("@auth/routes");
const SERVER_PORT = 4002;
const log = (0, shared_develope_tools_1.winstonLogger)(`${config_1.config.ELASTIC_SEARCH_URL}`, 'authenticationServer', 'debug');
function start(app) {
    securityMiddleware(app);
    standardMiddleware(app);
    routesMiddleware(app);
    startElasticSearch();
    startQueues();
    authErrorHandler(app);
    startServer(app);
}
function securityMiddleware(app) {
    app.set('trust proxy', 1);
    app.use((0, hpp_1.default)());
    app.use((0, helmet_1.default)());
    app.use((0, cors_1.default)({
        origin: config_1.config.API_GATEWAY_URL,
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
    }));
    app.use((req, _res, next) => {
        if (req.headers.authorization) {
            const token = req.headers.authorization.split(' ')[1];
            const payload = (0, jsonwebtoken_1.verify)(token, config_1.config.JWT_TOKEN);
            req.currentUser = payload;
        }
        next();
    });
}
function standardMiddleware(app) {
    app.use((0, compression_1.default)());
    app.use((0, express_1.json)({ limit: '200mb' }));
    app.use((0, express_1.urlencoded)({ extended: true, limit: '200mb' }));
}
function routesMiddleware(app) {
    (0, routes_1.appRoutes)(app);
}
function startQueues() {
    return __awaiter(this, void 0, void 0, function* () {
        exports.authChannel = (yield (0, connection_1.default)());
    });
}
function startElasticSearch() {
    (0, elasticsearch_1.checkConnection)();
}
function authErrorHandler(app) {
    app.use((error, _req, res, next) => {
        log.log('error', `AuthService ${error.comingFrom}:`, error);
        if (error instanceof shared_develope_tools_1.CustomError) {
            res.status(error.statusCode).json(error.serializeErrors());
        }
        next();
    });
}
function startServer(app) {
    try {
        const httpServer = new node_http_1.default.Server(app);
        log.info(`Authentication server has started with process id ${process.pid}`);
        httpServer.listen(SERVER_PORT, () => {
            log.info(`Authentication server running on port ${SERVER_PORT}`);
        });
    }
    catch (error) {
        log.log('error', 'AuthService startServer() method error:', error);
    }
}
//# sourceMappingURL=server.js.map