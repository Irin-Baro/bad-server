import sharp from 'sharp'

const formats = ['png', 'jpeg', 'gif', 'svg']

// Тип файла в запросе можно подделать, поэтому проверяем содержимое
export default async function isImage(filePath: string) {
    try {
        const { format } = await sharp(filePath).metadata()
        return formats.includes(format as string)
    } catch {
        return false
    }
}
