import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRoute.js'
import mentorRouter from './routes/mentorRoute.js'
import userRouter from './routes/userRoute.js'


// app config
const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()

// middlewares
app.use(express.json())
app.use(cors())

app.use((req, res, next) => {
    console.log("REQUEST:", req.method, req.url);
    next();
});

// api endpoints
app.use('/api/admin',adminRouter)
app.use('/api/mentor',mentorRouter)
app.use('/api/user',userRouter) 
console.log("Mentor route loaded")
console.log("MENTOR ROUTER TYPE:", typeof mentorRouter)
// localhost:4000/api/admin/add-mentor

app.get('/',(req, res)=>{
    res.send('API WORKING')
})



app.get('/test', (req, res) => {
    console.log("TEST ROUTE HIT");
    res.json({ ok: true });
});
// app.use((req, res, next) => {
//     console.log("REQUEST:", req.method, req.url);
//     next();
// });



app.listen(port, ()=>console.log("Server Started",port))




// import express from 'express';
// import cors from 'cors';
// import dotenv from 'dotenv';
// import adminRoutes from './routes/adminRoutes.js';

// dotenv.config();
// const app = express();
// app.use(express.json());
// app.use(cors());

// // use admin routes
// app.use('/api/admin', adminRoutes);

// const PORT = process.env.PORT || 4000;
// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
