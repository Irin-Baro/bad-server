import { NextFunction, Request, Response } from 'express'
import { unlink } from 'fs/promises'
import { constants } from 'http2'
import BadRequestError from '../errors/bad-request-error'
import isImage from '../utils/isImage'

const MIN_FILE_SIZE = 2 * 1024

export const uploadFile = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    if (!req.file) {
        return next(new BadRequestError('Файл не загружен'))
    }
    try {
        if (req.file.size <= MIN_FILE_SIZE) {
            await unlink(req.file.path)
            return next(
                new BadRequestError('Размер файла должен быть больше 2 КБ')
            )
        }
        if (!(await isImage(req.file.path))) {
            await unlink(req.file.path)
            return next(new BadRequestError('Файл не является изображением'))
        }
        const fileName = process.env.UPLOAD_PATH
            ? `/${process.env.UPLOAD_PATH}/${req.file.filename}`
            : `/${req.file?.filename}`
        return res.status(constants.HTTP_STATUS_CREATED).send({
            fileName,
            originalName: req.file?.originalname,
        })
    } catch (error) {
        return next(error)
    }
}

export default {}
