"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRoutes = authRoutes;
const password_1 = require("@auth/controllers/password");
const signin_1 = require("@auth/controllers/signin");
const signup_1 = require("@auth/controllers/signup");
const verify_email_1 = require("@auth/controllers/verify-email");
const express_1 = __importDefault(require("express"));
const router = express_1.default.Router();
function authRoutes() {
    router.post('/signup', signup_1.create);
    router.post('/signin', signin_1.read);
    router.put('/verify-email', verify_email_1.update);
    router.put('/forgot-password', password_1.forgotPassword);
    router.put('/reset-password/:token', password_1.resetPassword);
    return router;
}
//# sourceMappingURL=auth.js.map