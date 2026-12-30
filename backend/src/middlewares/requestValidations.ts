import { Joi, celebrate } from 'celebrate'
import { StatusType } from '../models/order'
import { Role } from '../models/user'

const MAX_LIMIT = 50

const number = () => Joi.number().min(0).empty('')
const date = () => Joi.date().iso().empty('')

const listQuery = {
    page: Joi.number()
        .integer()
        .min(0)
        .custom((value) => Math.max(value, 1)),
    limit: Joi.number()
        .integer()
        .min(1)
        .custom((value) => Math.min(value, MAX_LIMIT)),
    search: Joi.string().max(100).allow(''),
}

const sortOrder = Joi.string().valid('asc', 'desc')

const userFields = {
    name: Joi.string().min(2).max(30),
    email: Joi.string().max(254).email(),
    phone: Joi.string().max(20),
}

export const validateOrdersQuery = celebrate({
    query: Joi.object()
        .keys({
            ...listQuery,
            sortField: Joi.string().valid(
                'createdAt',
                'orderNumber',
                'status',
                'totalAmount'
            ),
            sortOrder,
            status: Joi.string()
                .valid(...Object.values(StatusType))
                .empty(''),
            totalAmountFrom: number(),
            totalAmountTo: number(),
            orderDateFrom: date(),
            orderDateTo: date(),
        })
        .unknown(true),
})

export const validateMyOrdersQuery = celebrate({
    query: Joi.object().keys(listQuery).unknown(true),
})

export const validateCustomersQuery = celebrate({
    query: Joi.object()
        .keys({
            ...listQuery,
            sortField: Joi.string().valid(
                'createdAt',
                'name',
                'totalAmount',
                'orderCount',
                'lastOrderDate'
            ),
            sortOrder,
            registrationDateFrom: date(),
            registrationDateTo: date(),
            lastOrderDateFrom: date(),
            lastOrderDateTo: date(),
            totalAmountFrom: number(),
            totalAmountTo: number(),
            orderCountFrom: number(),
            orderCountTo: number(),
        })
        .unknown(true),
})

export const validateOrderStatusBody = celebrate({
    body: Joi.object().keys({
        status: Joi.string()
            .valid(...Object.values(StatusType))
            .required(),
    }),
})

export const validateProfileBody = celebrate({
    body: Joi.object().keys(userFields),
})

export const validateCustomerBody = celebrate({
    body: Joi.object().keys({
        ...userFields,
        roles: Joi.array().items(Joi.string().valid(...Object.values(Role))),
    }),
})
