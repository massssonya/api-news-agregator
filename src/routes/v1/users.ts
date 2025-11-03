import express, { Request, Response } from 'express'
import { usersService } from '@/services'
import { User } from '@/types/user.types'


const router = express.Router()

router.get('/', async (req: Request, res: Response) => {
    try {
        const data = await usersService.getAll()
        if (!data) {
            return res.status(404).json({
                status: "Error",
                message: 'Failed to get users'
            })
        }
        res.status(200).json({
            status: 'Success',
            data
        })
    } catch (err) {
        console.error('Error getting users', err)
        res.status(500).json({ error: 'Failed to get users' })
    }
})

router.get('/:id', async (req: Request, res: Response) => {
    const id = req.params.id
    try {
        const user = await usersService.getById(id)

        if (!user) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to get user with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: user
        })
    } catch (err) {
        console.error(`Error getting user with id ${id}`, err)
        res.status(500).json({ error: `Failed to get user with id ${id}` })
    }
})

router.post("/", async (req: Request, res: Response) => {
    const data = req.body
    try {
        const newUser = await usersService.create(data)
        res.status(201).json({ status: 'Success', message: 'User successfully created', data: newUser })
    } catch (err) {
        console.error(`Error creatting user`, err)
        res.status(500).json({ error: `Failed to create user` })
    }
})



router.delete('/:id', async (req: Request, res: Response) => {
    const id = req.params.id
    try {
        const user = await usersService.delete(id)

        if (!user) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to delete user with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: user
        })
    } catch (err) {
        console.error(`Error deleted user with id ${id}`, err)
        res.status(500).json({ error: `Failed to delete user with id ${id}` })
    }
})

router.patch("/:id", async (req: Request, res: Response) => {
    const id = req.params.id
    const data = req.body as User
    try {
        const source = await usersService.update(id, data)

        if (!source) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to update user with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: source
        })
    } catch (err) {
        console.error(`Error update user with id ${id}`, err)
        res.status(500).json({ error: `Failed to update user with id ${id}` })
    }
})

export default router