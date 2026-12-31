import { unlink } from 'fs'
import { basename, join } from 'path'

// basename не даёт выйти за пределы папки с изображениями
export default function removeImage(fileName?: string) {
    if (!fileName) return

    unlink(
        join(
            __dirname,
            '../public',
            process.env.UPLOAD_PATH || '',
            basename(fileName)
        ),
        (err) => {
            if (err) console.error(err.message)
        }
    )
}
