const passport = require('passport')
const dotenv =require('dotenv')
dotenv.config()
var GoogleStrategy = require('passport-google-oauth20').Strategy;
// Yahan hum Passport ki Google OAuth strategy import kar rahe hain. 

//Passport ko Google authentication strategy use karne ke liye configure karo.
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID,
    clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL
    //Login successful hone ke baad Google ko pata hona chahiye: "User ko kis URL par wapas bhejna hai?"
  },
  function(accessToken, refreshToken, profile, cb) {
    // access token => Iska use Google APIs ko access karne ke liye ho sakta hai, depending on requested scopes.
    // refresh token => Refresh token ka purpose long-lived access obtain karna hota hai jab access token expire ho jaye. Basic login implementation mein aksar tumhe iski zarurat nahi hoti.
    // prpfile=> Google user ki information deta hai.
    // 
    return cb(null, profile);
  }
));

passport.serializeUser(function(user, done) {
  done(null, user);
});// serializeUser() decide karta hai: "Session ke andar user ki kaunsi information store karni hai?"

passport.deserializeUser(function(user, done) {

    done(null, user);

});