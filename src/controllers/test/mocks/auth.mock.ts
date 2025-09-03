// http request, http response

import { IAuthPayload, IAuthDocument } from "@heloyom/shared-develope-tools";
import { Response } from "express"

export const authMockRequest = (sessionData: IJWT, body: IAuthMock, currentUser?: IAuthPayload | null, params?: unknown) => ({
    session: sessionData,
    body,
    params,
    currentUser
});

export const authMockResponse = (): Response => {
    const res: Response = {} as Response;
    res.status = jest.fn().mockReturnValue(res);
    res.json = jest.fn().mockReturnValue(res);
    return res;
}

export interface IAuthMock {
    id?: number;
    username?: string;
    email?: string;
    password?: string;
    createdAt?: Date | string;
}

export interface IJWT {
    jwt?: string;
}

export const authUserPayload: IAuthPayload = {
    id: 1,
    username: 'Meir',
    email: 'meir@gmail.com',
    iat: 1232154359
}

export const authMock: IAuthDocument = {
    id: 1,
    profilePublicId: '123428712838478382',
    username: 'Meir',
    email: 'meir@test.com',
    country: 'Isreal',
    profilePicture: '',
    emailVerified: 1,
    createdAt: '2023-12-19T07:42:24.431Z',
    comparePassword: () => { },
    hashPassword: () => false,
} as unknown as IAuthDocument