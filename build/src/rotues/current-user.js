"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.currentUserRoutes = currentUserRoutes;
const current_user_1 = require("@auth/controllers/current-user");
const express_1 = __importDefault(require("express"));
const refresh_token_1 = require("@auth/controllers/refresh-token");
const router = express_1.default.Router();
function currentUserRoutes() {
    router.get('/refresh-token/:username', refresh_token_1.token);
    router.get('/currentuser', current_user_1.read);
    router.post('/resend-email', current_user_1.resendEmail);
    return router;
}
//# sourceMappingURL=current-user.js.map