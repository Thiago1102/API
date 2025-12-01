import express from 'express'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const app = express()

app.use(express.json())


app.post('/usuarios', async (req, res) => {
    try {
        console.log('Datos recibidos:', req.body)

        const user = await prisma.user.create({
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })

        res.status(201).json(user)
    } catch (error) {
        console.error('Error en POST:', error)
        res.status(500).json({ error: error.message })
    }
})

app.get('/usuarios', async (req, res) => {

    const where = {}

    if (req.query.name) {
        where.name = req.query.name
    }

    if (req.query.email) {
        where.email = req.query.email
    }

    if (req.query.age) {
        where.age = req.query.age
    }

    const users = await prisma.user.findMany({
        where
    })

    res.status(200).json(users)
})



app.put('/usuarios/:id', async (req, res) => {
    try {
        const user = await prisma.user.update({
            where: {
                id: req.params.id
            },
            data: {
                email: req.body.email,
                name: req.body.name,
                age: req.body.age
            }
        })

        res.status(200).json(user)
    } catch (error) {
        console.error('Error en PUT:', error)

        if (error.code === 'P2002') {
            res.status(400).json({ error: 'Este email ya está en uso por otro usuario' })
        } else if (error.code === 'P2025') {
            res.status(404).json({ error: 'Usuario no encontrado' })
        } else {
            res.status(500).json({ error: error.message })
        }
    }
})

app.delete('/usuarios/:id', async (req, res) => {
    try {
        await prisma.user.delete({
            where: {
                id: req.params.id
            }
        })

        res.status(200).json({ message: 'Usuario eliminado correctamente' })
    } catch (error) {
        console.error('Error en DELETE:', error)

        if (error.code === 'P2025') {
            res.status(404).json({ error: 'Usuario no encontrado' })
        } else {
            res.status(500).json({ error: error.message })
        }
    }
})

app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000')
})