import { ErrorRequestHandler } from 'express'
import { MulterError } from 'multer'

const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
    const statusCode = err instanceof MulterError ? 400 : err.statusCode || 500
    const message =
        statusCode === 500 ? 'На сервере произошла ошибка' : err.message
    // Ошибки клиента не пишем, чтобы поток запросов не заполнил диск логами
    if (statusCode >= 500) console.error(err)

    res.status(statusCode).send({ message })

    next()
}

export default errorHandler
