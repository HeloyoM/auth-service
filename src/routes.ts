import { Application } from "express";
import { authRoutes } from "./rotues/auth";
import { verifyGatewayRequest } from "@heloyom/shared-develope-tools";
import { healthRoutes } from "@auth/rotues/health";
import { currentUserRoutes } from "@auth/rotues/current-user";
import { seedRoutes } from "@auth/rotues/seed";

const BASE_PATH = '/api/v1/auth';

export function appRoutes(app: Application): void {
    app.use('', healthRoutes());
    app.use(BASE_PATH, seedRoutes());
    app.use(BASE_PATH, verifyGatewayRequest, authRoutes());
    app.use(BASE_PATH, verifyGatewayRequest, currentUserRoutes());
}