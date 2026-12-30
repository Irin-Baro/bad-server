import { rateLimit } from 'express-rate-limit'

const WINDOW_MS = 60 * 1000

const message = { message: 'Слишком много запросов, попробуйте позже' }

// Все запросы к API с одного адреса
export const apiLimiter = rateLimit({
    windowMs: WINDOW_MS,
    limit: 60,
    standardHeaders: true,
    legacyHeaders: false,
    message,
})

// Подбор пароля: считаются только неудачные попытки
export const authLimiter = rateLimit({
    windowMs: WINDOW_MS,
    limit: 10,
    skipSuccessfulRequests: true,
    standardHeaders: true,
    legacyHeaders: false,
    message,
})
