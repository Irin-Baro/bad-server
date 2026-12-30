import { createHmac, randomBytes, timingSafeEqual } from 'crypto'
import { CookieOptions, NextFunction, Request, Response } from 'express'
import { CSRF_SECRET } from '../config'
import ForbiddenError from '../errors/forbidden-error'

const COOKIE_NAME = '_csrf'
const HEADER_NAME = 'X-CSRF-Token'
const SAFE_METHODS = ['GET', 'HEAD', 'OPTIONS']

const cookieOptions: CookieOptions = {
    httpOnly: true,
    sameSite: 'strict',
    path: '/',
}

const isEqual = (a: string, b: string) => {
    const first = Buffer.from(a)
    const second = Buffer.from(b)
    return first.length === second.length && timingSafeEqual(first, second)
}

const sign = (value: string) =>
    createHmac('sha256', CSRF_SECRET).update(value).digest('hex')

const createToken = () => {
    const value = randomBytes(32).toString('hex')
    return `${value}.${sign(value)}`
}

const isValidToken = (token: unknown): token is string => {
    if (typeof token !== 'string') return false
    const [value, signature] = token.split('.')
    return Boolean(value && signature) && isEqual(signature, sign(value))
}

// GET /auth/csrf-token
export const getCsrfToken = (req: Request, res: Response) => {
    const current = req.cookies[COOKIE_NAME]
    const csrfToken = isValidToken(current) ? current : createToken()

    res.cookie(COOKIE_NAME, csrfToken, cookieOptions)
    res.set('Cache-Control', 'no-store')
    res.json({ csrfToken })
}

// Токен из заголовка должен совпасть с токеном из cookie
export const csrfProtection = (
    req: Request,
    _res: Response,
    next: NextFunction
) => {
    if (SAFE_METHODS.includes(req.method)) return next()

    const cookieToken = req.cookies[COOKIE_NAME]
    const headerToken = req.header(HEADER_NAME)

    if (
        !isValidToken(cookieToken) ||
        !headerToken ||
        !isEqual(cookieToken, headerToken)
    ) {
        return next(new ForbiddenError('Недействительный CSRF-токен'))
    }

    return next()
}
