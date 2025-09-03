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
Object.defineProperty(exports, "__esModule", { value: true });
exports.createAuthUser = createAuthUser;
exports.getAuthUserById = getAuthUserById;
exports.getUserByUsernameOrEmail = getUserByUsernameOrEmail;
exports.getUserByEmail = getUserByEmail;
exports.getAuthUserByVerificationToken = getAuthUserByVerificationToken;
exports.getUserByUsername = getUserByUsername;
exports.getAuthUserByPasswordToken = getAuthUserByPasswordToken;
exports.updateVerifyEmailField = updateVerifyEmailField;
exports.updatePasswordToken = updatePasswordToken;
exports.updatePassword = updatePassword;
exports.signToken = signToken;
const shared_develope_tools_1 = require("@heloyom/shared-develope-tools");
const config_1 = require("@auth/config");
const sequelize_1 = require("sequelize");
const auth_schema_1 = require("@auth/models/auth.schema");
const auth_producer_1 = require("@auth/queues/auth.producer");
const server_1 = require("@auth/server");
const lodash_1 = require("lodash");
const jsonwebtoken_1 = require("jsonwebtoken");
const log = (0, shared_develope_tools_1.winstonLogger)(`${config_1.config.ELASTIC_SEARCH_URL}`, 'authService', 'debug');
function createAuthUser(data) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const result = yield auth_schema_1.AuthModel.create(data);
            console.log({ result });
            const messageDetails = {
                username: result.dataValues.username,
                email: result.dataValues.email,
                profilePicture: result.dataValues.profilePicture,
                country: result.dataValues.country,
                createdAt: result.dataValues.createdAt,
                type: 'auth'
            };
            yield (0, auth_producer_1.publishDirectMessage)(server_1.authChannel, 'jobber-buyer-update', 'user-buyer', JSON.stringify(messageDetails), 'Buyer details sent to buyer service.');
            const userData = (0, lodash_1.omit)(messageDetails, ['password']);
            return userData;
        }
        catch (error) {
            log.error(error);
        }
    });
}
function getAuthUserById(authId) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: { id: authId },
                attributes: {
                    exclude: ['password']
                }
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
// Op.gt = OR operator
function getUserByUsernameOrEmail(username, email) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: {
                    [sequelize_1.Op.or]: [{ username: (0, shared_develope_tools_1.firstLetterUppercase)(username) }, { email: (0, shared_develope_tools_1.lowerCase)(email) }]
                },
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
function getUserByEmail(email) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: {
                    email: { email: (0, shared_develope_tools_1.lowerCase)(email) }
                },
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
function getAuthUserByVerificationToken(token) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: {
                    emailVerificationToken: token
                },
                attributes: {
                    exclude: ['password']
                }
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
function getUserByUsername(username) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: { username: (0, shared_develope_tools_1.firstLetterUppercase)(username) },
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
/* Op.gt = greater then operator
 Op.and = AND operator*/
function getAuthUserByPasswordToken(token) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            const user = yield auth_schema_1.AuthModel.findOne({
                where: {
                    [sequelize_1.Op.and]: [{ passwordResetToken: token }, { passwordResetExpires: { [sequelize_1.Op.gt]: new Date() } }]
                },
            });
            return user === null || user === void 0 ? void 0 : user.dataValues;
        }
        catch (error) {
            log.error(error);
        }
    });
}
function updateVerifyEmailField(authId, emailVerified, emailVerificationToken) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield auth_schema_1.AuthModel.update(!emailVerificationToken ? {
                emailVerified
            } : {
                emailVerified,
                emailVerificationToken
            }, { where: { id: authId } });
        }
        catch (error) {
            log.error(error);
        }
    });
}
function updatePasswordToken(authId, token, tokenExpiration) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield auth_schema_1.AuthModel.update({
                passwordResetToken: token,
                passwordResetExpires: tokenExpiration
            }, { where: { id: authId } });
        }
        catch (error) {
            log.error(error);
        }
    });
}
function updatePassword(authId, password) {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            yield auth_schema_1.AuthModel.update({
                password,
                passwordResetToken: '',
                passwordResetExpires: new Date()
            }, { where: { id: authId } });
        }
        catch (error) {
            log.error(error);
        }
    });
}
function signToken(id, email, username) {
    return (0, jsonwebtoken_1.sign)({
        id,
        email,
        username
    }, config_1.config.JWT_TOKEN);
}
//# sourceMappingURL=auth.service.js.map