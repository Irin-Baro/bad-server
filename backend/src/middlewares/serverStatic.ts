import express from 'express'

// express.static не отдаёт файлы за пределами baseDir
export default function serveStatic(baseDir: string) {
    return express.static(baseDir, {
        index: false,
        redirect: false,
        maxAge: '1d',
        setHeaders: (res) => {
            // Не даёт выполниться скриптам внутри загруженных SVG
            res.setHeader(
                'Content-Security-Policy',
                "default-src 'none'; style-src 'unsafe-inline'; sandbox"
            )
            res.setHeader('X-Content-Type-Options', 'nosniff')
        },
    })
}
