const rateLimit = require("express-rate-limit");

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes

  max: 100, 

  message: {
    success: false,
    message: "Too many requests. Please try again later."
  },

  standardHeaders: true,
  legacyHeaders: false
});

const registerRateLimiter = rateLimit({
  windowMs:2*60*1000,
  max:5,

  message:{
    success:false,
    message:"To many register Attempts , Please try again later "
  },
   standardHeaders: true,
  legacyHeaders: false
})

const loginRateLimiter = rateLimit({
  windowMs:2*60*1000,
  max:5,

  message:{
    success:false,
    message:"To many login Attempts , Please try again later "
  },
   standardHeaders: true,
  legacyHeaders: false
})

const geminiRateLimiter =  rateLimit({
   windowMs:2*60*1000,
   max:5,

   message:{
    success:false,
    message:"Too many attemps , please try again later",
   },
   standardHeaders: true,
  legacyHeaders: false
})



module.exports = {apiLimiter , loginRateLimiter , registerRateLimiter , geminiRateLimiter};