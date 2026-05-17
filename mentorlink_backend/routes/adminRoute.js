import express from 'express'
import { addMentor, allMentors, loginAdmin } from '../controllers/adminController.js'
import upload from '../middlewares/multer.js' 
import authAdmin from '../middlewares/authAdmin.js'
import { changeAvailablity } from '../controllers/mentorController.js'

const adminRouter = express.Router()

adminRouter.post('/add-mentor',authAdmin,upload.single('image'),addMentor)
adminRouter.post('/login',loginAdmin)
adminRouter.post('/all-mentors',authAdmin,allMentors)
adminRouter.post('/change-availablity',authAdmin,changeAvailablity)



export default adminRouter




// import express from 'express';
// import jwt from 'jsonwebtoken';
// import authAdmin from '../middleware/authAdmin.js';

// const router = express.Router();

// // ✅ Admin login route
// router.post('/login', async (req, res) => {
//   const { email, password } = req.body;

//   if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
//     const token = jwt.sign(
//       process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD,
//       process.env.JWT_SECRET
//     );
//     return res.json({ success: true, token });
//   } else {
//     return res.json({ success: false, message: 'Invalid Credentials' });
//   }
// });

// // ✅ Example protected route
// router.post('/add-mentor', authAdmin, async (req, res) => {
//   // handle mentor addition here
//   res.json({ success: true, message: 'Mentor added successfully' });
// });

// export default router;
