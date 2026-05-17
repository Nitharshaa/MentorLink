// import jwt from 'jsonwebtoken'

// // admin authentication middleware
// const authAdmin = async (req, res, next) => {
//     try {
        
//         const {atoken} = req.headers
//         if(!atoken){
//             return res.json({success:false,message:'Not Authorized Login Again'})
//         }
//         const token_decode = jwt.verify(atoken,process.env.JWT_SECRET)

//         if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD){
//             return res.json({success:false,message:'Not Authorized Login Again'})
//         }

//         next()


//     } catch (error) {
//         console.log(error)
//         res.json({success:false, message:error.message})
//     }
// }

// export default authAdmin




// import jwt from 'jsonwebtoken';

// // admin authentication middleware
// const authAdmin = async (req, res, next) => {
//   try {
//     const token = req.headers.atoken || req.headers.aToken || req.headers['aToken'] || req.headers['atoken'];

//     if (!token) {
//       return res.json({ success: false, message: 'Not Authorized. Login Again.' });
//     }

//     const token_decode = jwt.verify(token, process.env.JWT_SECRET);

//     if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//       return res.json({ success: false, message: 'Not Authorized. Login Again.' });
//     }

//     next();
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// export default authAdmin;




// import jwt from 'jsonwebtoken';

// const authAdmin = async (req, res, next) => {
//   try {
//     const { atoken } = req.headers;
//     if (!atoken) {
//       return res.json({ success: false, message: 'Not Authorized Login Again' });
//     }

//     const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);

//     if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//       return res.json({ success: false, message: 'Not Authorized Login Again' });
//     }

//     next();
//   } catch (error) {
//     return res.json({ success: false, message: error.message });
//   }
// };

// export default authAdmin;





// import jwt from 'jsonwebtoken';

// // admin authentication middleware
// const authAdmin = async (req, res, next) => {
//   try {
//     const { atoken } = req.headers;
//     if (!atoken) {
//       return res.json({ success: false, message: 'Not Authorized Login Again' });
//     }

//     const token_decode = jwt.verify(atoken, process.env.JWT_SECRET);

//     if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
//       return res.json({ success: false, message: 'Not Authorized Login Again' });
//     }

//     next();
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// export default authAdmin;





import jwt from 'jsonwebtoken';

const authAdmin = (req, res, next) => {
  try {
    console.log("Backend received token:", req.headers.atoken);
    const { atoken } = req.headers;

    if (!atoken) {
      return res.json({ success: false, message: 'Not Authorized Login Again' });
    }

    const decoded = jwt.verify(atoken, process.env.JWT_SECRET);

    if (decoded.email !== process.env.ADMIN_EMAIL) {
      return res.json({ success: false, message: 'Not Authorized Login Again' });
    }

    next(); // ✅ Authorization successful
  } catch (error) {
    console.error('Auth error:', error);
    return res.json({ success: false, message: 'Invalid or Expired Token' });
  }
};

export default authAdmin;

