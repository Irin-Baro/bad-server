import sanitizeHtml from 'sanitize-html'

const options: sanitizeHtml.IOptions = {
    allowedTags: ['a', 'b', 'strong', 'i', 'em', 'u', 'br', 'p', 'div'],
    allowedAttributes: { a: ['href'] },
    allowedSchemes: ['http', 'https', 'mailto', 'tel'],
}

export default function sanitizeComment(comment = '') {
    return sanitizeHtml(comment, options)
}