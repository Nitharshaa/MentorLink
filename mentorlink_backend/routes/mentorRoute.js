// import express from 'express'
// import { mentorList } from '../controllers/mentorController.js'

// const mentorRouter = express.Router()

// mentorRouter.get('/list',mentorList)
// console.log("mentorRoute file loaded")

// export default mentorRouter

// import express from 'express'

// const mentorRouter = express.Router()

// mentorRouter.get('/list', (req, res) => {
//     res.json({
//         success: true,
//         message: "MENTOR ROUTE WORKING"
//     })
// })

// export default mentorRouter



// import express from 'express'

// const router = express.Router()

// router.get('/list', (req, res) => {
//     console.log("🔥 MENTOR ROUTE HIT")
//     res.json({
//         success: false,
//         message: "WORKING"
//     })
// })

// export default router


// import express from 'express'
// import { mentorList } from '../controllers/mentorController.js'

// mentorRouter.get('/list', (req, res) => {
//     console.log("MENTOR LIST ROUTE HIT");
//     res.json({ test: true });
// });

// console.log("MENTOR ROUTE FILE LOADED");

// const mentorRouter = express.Router()

// //mentorRouter.get('/list', mentorList)

// console.log("mentorRoute file loaded")

// export default mentorRouter



import express from 'express'
import { mentorList } from '../controllers/mentorController.js'

const mentorRouter = express.Router()

console.log("MENTOR ROUTE FILE LOADED")

mentorRouter.get('/list', mentorList)

// test route (optional)
// mentorRouter.get('/list', (req, res) => {
//     console.log("MENTOR LIST ROUTE HIT");
//     res.json({ test: true });
// });

export default mentorRouter