import express, { Request, Response } from 'express'
import { sourceService } from '@/services'
import { SourceDto } from '@/types/dto/source.dto'
import { UpdateSource } from '@/types/source.types'

const router = express.Router()

router.get('/', async (req: Request, res: Response) => {
    try {
        const sources = await sourceService.getAll()
        if (!sources) {
            return res.status(404).json({
                status: "Error",
                message: 'Failed to get sources'
            })
        }
        res.status(200).json({
            status: 'Success',
            data: sources
        })
    } catch (err) {
        console.error('Error getting sources', err)
        res.status(500).json({ error: 'Failed to get sources' })
    }
})

router.get('/:id', async (req: Request, res: Response) => {
    const id = req.params.id
    try {
        const source = await sourceService.getById(id)

        if (!source) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to get source with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: source
        })
    } catch (err) {
        console.error(`Error getting source with id ${id}`, err)
        res.status(500).json({ error: `Failed to get source with id ${id}` })
    }
})

router.delete('/:id', async (req: Request, res: Response) => {
    const id = req.params.id
    try {
        const source = await sourceService.delete(id)

        if (!source) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to delete source with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: source
        })
    } catch (err) {
        console.error(`Error delete source with id ${id}`, err)
        res.status(500).json({ error: `Failed to delete source with id ${id}` })
    }
})

router.post('/', async (req: Request, res: Response) => {
    const data = req.body as Partial<SourceDto>
    try {
        const source = await sourceService.create(data)

        if (!source) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to create source`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: source
        })
    } catch (err) {
        console.error(`Error create source`, err)
        res.status(500).json({ error: `Failed to create source` })
    }
})

router.patch("/:id", async (req: Request, res: Response) => {
    const id = req.params.id
    const data = req.body as UpdateSource
    try {
        const source = await sourceService.update(id, data)

        if (!source) {
            return res.status(404).json({
                status: "Error",
                message: `Failed to update source with id ${id}`
            })
        }
        res.status(200).json({
            status: 'Success',
            data: source
        })
    } catch (err) {
        console.error(`Error update source with id ${id}`, err)
        res.status(500).json({ error: `Failed to update source with id ${id}` })
    }
})

export default router