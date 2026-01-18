import express from 'express'
import cors from 'cors'
import { userRouter } from './routes/users.js'


const app = express()
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))



// get main page
app.get('/', (req, res) => {
    res.send('<h1 style="text-align:center">/users pathga kiring!</h1>')
})

app.use('/users', userRouter);


// 404 page
app.get(/.*/, (req, res) => {
    res.status(404).send(`<h1 style="text-align:center">404 Not Found</h1>`)
})

const PORT = 7777;
app.listen(PORT, () => console.log('Server running on http://localhost:7777'))
