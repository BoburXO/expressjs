import express from 'express';

export const userRouter = express.Router();

let users = [
    {
        id: 1,
        name: 'Bobur',
        age: 23
    },
    {
        id: 2,
        name: 'Abbos',
        age: 22
    },
    {
        id: 3,
        name: 'Yusuf',
        age: 23
    }
]

// get + search filter
userRouter.get('/', (req, res) => {
    try {
        const { search } = req.query

        if (!search) {
            return res.status(200).json(users)
        }

        const filteredUsers = users.filter(user =>
            user.name.toLowerCase().includes(search.toLowerCase())
        )

        res.status(200).json(filteredUsers)

    } catch (error) {
        res.status(500).json({
            message: 'Serverda xatolik'
        })
    }
})

// post
userRouter.post('/', (req, res) => {
    try {
        const { name, age } = req.body

        if (!name) {
            return res.status(400).json({ message: 'Name required' })
        }

        if (name.length < 3) {
            return res.status(400).json({ message: 'Min 3 chars' })
        }

        const exists = users.some(
            user => user.name.toLowerCase() === name.toLowerCase()
        )

        if (exists) {
            return res.status(400).json({ message: 'Already exists' })
        }

        const newUser = {
            id: users.length + 1,
            name,
            age
        }

        users.push(newUser)

        res.status(201).json({
            message: 'User qo‘shildi',
            user: newUser
        })

    } catch (error) {
        console.log(error) // 👈 debugging uchun
        res.status(500).json({ message: 'Server error' })
    }
})

// get by id
userRouter.get('/:id', (req, res) => {
    try {
        const id = Number(req.params.id)

        const user = users.find(u => u.id === id)

        if (!user) {
            return res.status(404).json({
                message: 'User topilmadi'
            })
        }

        res.status(200).json(user)

    } catch (error) {
        res.status(500).json({
            message: 'Serverda xatolik'
        })
    }
})

// delete
userRouter.delete('/:id', (req, res) => {
    try {
        const id = Number(req.params.id)

        const index = users.findIndex(u => u.id === id)

        if (index === -1) {
            return res.status(404).json({
                message: 'User topilmadi'
            })
        }

        const deletedUser = users[index]
        users.splice(index, 1)

        res.status(200).json({
            message: 'User o‘chirildi',
            user: deletedUser
        })

    } catch (error) {
        res.status(500).json({
            message: 'Serverda xatolik'
        })
    }
})


// update user = put
userRouter.put('/:id', (req, res) => {
    try {
        const id = Number(req.params.id)
        const { name, age } = req.body

        const user = users.find(u => u.id === id)

        if (!user) {
            return res.status(404).json({
                message: 'User topilmadi'
            })
        }

        // name validation (agar kelsa)
        if (name) {
            if (name.length < 3) {
                return res.status(400).json({
                    message: 'Name min 3 chars'
                })
            }

            const exists = users.some(
                u => u.name.toLowerCase() === name.toLowerCase() && u.id !== id
            )

            if (exists) {
                return res.status(400).json({
                    message: 'Name already exists'
                })
            }

            user.name = name
        }

        // age validation (agar kelsa)
        if (age !== undefined) {
            user.age = age
        }

        res.status(200).json({
            message: 'User yangilandi',
            user
        })

    } catch (error) {
        res.status(500).json({
            message: 'Serverda xatolik'
        })
    }
})