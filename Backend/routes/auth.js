// const express = require("express");
// const router = express.Router();
// const User = require("../models/User");
// const nodemailer = require("nodemailer");
// const bcrypt = require("bcryptjs");
// const crypto = require("crypto");

// /* ================= EMAIL CONFIG ================= */
// const transporter = nodemailer.createTransport({
//   service: "gmail",
//   auth: {
//     user: "koppadidivya01@gmail.com",
//     pass: "arvz bihx dgfa pmwa"
//   }
// });

// /* ================= TEMP OTP STORE ================= */
// const otpStore = {};

// /* ================= PASSWORD RULE ================= */
// const passwordRegex =
//   /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// /* ================= SIGNUP (OTP) ================= */

// router.post("/send-otp", async (req, res) => {
//   try {
//     const { name, email } = req.body;

//     if (!name || !email)
//       return res.status(400).json({ message: "Name and email required" });

//     if (!email.endsWith("@gmail.com"))
//       return res.status(400).json({ message: "Only @gmail.com allowed" });

//     if (await User.findOne({ email }))
//       return res.status(400).json({ message: "Account already exists" });

//     const otp = Math.floor(100000 + Math.random() * 900000).toString();

//     await transporter.sendMail({
//       from: "ClearWave AI <koppadidivya01@gmail.com>",
//       to: email,
//       subject: "ClearWave AI OTP Verification",
//       html: `<h2>Your OTP</h2><h1>${otp}</h1><p>Valid for 5 minutes</p>`
//     });

//     otpStore[email] = {
//       otp,
//       expiresAt: Date.now() + 5 * 60 * 1000,
//       verified: false
//     };

//     res.json({ message: "OTP sent" });
//   } catch {
//     res.status(500).json({ message: "Failed to send OTP" });
//   }
// });

// router.post("/verify-otp", (req, res) => {
//   const { email, otp } = req.body;
//   const record = otpStore[email];

//   if (!record) return res.status(400).json({ message: "OTP not found" });
//   if (record.expiresAt < Date.now())
//     return res.status(400).json({ message: "OTP expired" });
//   if (record.otp !== otp)
//     return res.status(400).json({ message: "Invalid OTP" });

//   record.verified = true;
//   res.json({ message: "OTP verified" });
// });

// router.post("/complete-signup", async (req, res) => {
//   const { name, email, password } = req.body;

//   if (!otpStore[email]?.verified)
//     return res.status(400).json({ message: "Email not verified" });

//   if (!passwordRegex.test(password))
//     return res.status(400).json({
//       message:
//         "Password must be 8+ chars, include upper, lower, number & special char"
//     });

//   const hash = await bcrypt.hash(password, 10);
//   await User.create({ name, email, password: hash });

//   delete otpStore[email];
//   res.json({ message: "Account created successfully" });
// });

// /* ================= LOGIN ================= */

// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ message: "Invalid credentials" });

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.status(400).json({ message: "Invalid credentials" });

//   res.json({ user: { id: user._id, name: user.name, email: user.email } });
// });

// /* ================= FORGOT PASSWORD ================= */

// router.post("/forgot-password", async (req, res) => {
//   const { email } = req.body;
//   if (!email) return res.status(400).json({ message: "Email required" });

//   const user = await User.findOne({ email });
//   if (!user) return res.status(400).json({ message: "Email not registered" });

//   const token = crypto.randomBytes(32).toString("hex");
//   user.resetToken = token;
//   user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
//   await user.save();

//   const resetLink = `http://192.168.1.5:3002/api/auth/reset-password/${token}`;

//   await transporter.sendMail({
//     from: "ClearWave AI <koppadidivya01@gmail.com>",
//     to: email,
//     subject: "Reset your ClearWave AI password",
//     html: `
//       <h2>Password Reset</h2>
//       <p>Click the button below to reset your password:</p>
//       <a href="${resetLink}"
//          style="padding:12px 22px;background:#000;color:#fff;
//                 text-decoration:none;border-radius:6px;display:inline-block">
//         Reset Password
//       </a>
//       <p style="font-size:13px;color:#555;margin-top:12px">
//         If you did not request a password reset, please ignore this email.
//       </p>
//     `
//   });

//   res.json({ message: "Reset link sent" });
// });

// /* ================= RESET PASSWORD PAGE ================= */

// router.get("/reset-password/:token", async (req, res) => {
//   const user = await User.findOne({
//     resetToken: req.params.token,
//     resetTokenExpiry: { $gt: Date.now() }
//   });

//   if (!user) return res.send("<h2>Invalid or expired link</h2>");

//   res.send(`
// <!DOCTYPE html>
// <html>
// <head>
// <meta name="viewport" content="width=device-width, initial-scale=1">
// <title>Reset Password</title>

// <link rel="stylesheet"
//  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"/>

// <style>
// *{box-sizing:border-box}
// body{
//   margin:0;
//   font-family:Arial;
//   background:linear-gradient(135deg,#667eea,#764ba2);
//   min-height:100vh;
//   display:flex;
//   justify-content:center;
//   align-items:center;
// }
// .box{
//   background:rgba(255,255,255,0.2);
//   backdrop-filter:blur(14px);
//   padding:24px;
//   border-radius:16px;
//   width:100%;
//   max-width:360px;
//   color:#fff;
// }
// h2{margin-top:0}
// .rules{
//   font-size:12px;
//   margin-bottom:10px;
//   opacity:.9;
// }
// .field{
//   position:relative;
//   margin-bottom:14px;
// }
// input{
//   width:100%;
//   padding:12px 40px 12px 12px;
//   border:none;
//   border-radius:8px;
//   outline:none;
// }
// .eye{
//   position:absolute;
//   right:12px;
//   top:50%;
//   transform:translateY(-50%);
//   cursor:pointer;
//   pointer-events:auto;
//   color:#000;
// }
// button{
//   width:100%;
//   padding:12px;
//   background:#000;
//   color:#fff;
//   border:none;
//   border-radius:8px;
//   cursor:pointer;
// }
// .msg{
//   text-align:center;
//   margin-bottom:8px;
// }
// </style>
// </head>

// <body>
// <div class="box">
// <h2>Reset Password</h2>

// <div class="rules">
// Password must be strong
// </div>

// <div class="msg" id="msg"></div>

// <div class="field">
// <input type="password" id="p1" placeholder="New Password">
// <i class="fa-solid fa-eye-slash eye" onclick="toggle('p1',this)"></i>
// </div>

// <div class="field">
// <input type="password" id="p2" placeholder="Confirm Password">
// <i class="fa-solid fa-eye-slash eye" onclick="toggle('p2',this)"></i>
// </div>

// <button onclick="resetPassword()">Reset Password</button>
// </div>

// <script>
// const regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$/;

// function toggle(id, icon){
//   const input = document.getElementById(id);
//   if(input.type==="password"){
//     input.type="text";
//     icon.classList.remove("fa-eye-slash");
//     icon.classList.add("fa-eye");
//   }else{
//     input.type="password";
//     icon.classList.remove("fa-eye");
//     icon.classList.add("fa-eye-slash");
//   }
// }

// async function resetPassword(){
//   const p1 = document.getElementById("p1").value;
//   const p2 = document.getElementById("p2").value;
//   const msg = document.getElementById("msg");

//   if(!regex.test(p1)){
//     msg.innerText="Password does not meet rules";
//     msg.style.color="red";
//     return;
//   }

//   if(p1 !== p2){
//     msg.innerText="Passwords do not match";
//     msg.style.color="red";
//     return;
//   }

//   const res = await fetch(location.pathname,{
//     method:"POST",
//     headers:{"Content-Type":"application/json"},
//     body:JSON.stringify({password:p1})
//   });

//   const d = await res.json();
//   msg.innerText = d.message;
//   msg.style.color = res.ok ? "lightgreen" : "red";
// }
// </script>
// </body>
// </html>
// `);
// });

// /* ================= RESET PASSWORD POST ================= */

// router.post("/reset-password/:token", async (req, res) => {
//   const { password } = req.body;

//   if (!passwordRegex.test(password))
//     return res.status(400).json({ message: "Weak password" });

//   const user = await User.findOne({
//     resetToken: req.params.token,
//     resetTokenExpiry: { $gt: Date.now() }
//   });

//   if (!user)
//     return res.status(400).json({ message: "Invalid or expired link" });

//   user.password = await bcrypt.hash(password, 10);
//   user.resetToken = undefined;
//   user.resetTokenExpiry = undefined;
//   await user.save();

//   res.json({ message: "Password reset successful. You can login now." });
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const User = require("../models/User");
const nodemailer = require("nodemailer");
const bcrypt = require("bcryptjs");
const crypto = require("crypto");
const otpStore = {};


router.post("/send-otp", async (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email)
      return res.status(400).json({ message: "Name and Email required" });

    if (!email.endsWith("@gmail.com"))
      return res.status(400).json({ message: "Only Gmail allowed" });

    if (await User.findOne({ email }))
      return res.status(400).json({ message: "Account already exists" });

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await transporter.sendMail({
      from: "ClearWave AI <koppadidivya01@gmail.com>",
      to: email,
      subject: "ClearWave AI OTP Verification",
      html: `<h3>Your OTP: ${otp}</h3><p>Valid for 5 minutes</p>`
    });

    otpStore[email] = {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000,
      verified: false
    };

    res.json({ message: "OTP sent successfully" });

  } catch (err) {
    console.error("SEND OTP ERROR:", err);
    res.status(500).json({ message: "Failed to send OTP" });
  }
});
router.post("/verify-otp", (req, res) => {
  const { email, otp } = req.body;

  const record = otpStore[email];
  if (!record)
    return res.status(400).json({ message: "OTP not found" });

  if (record.expiresAt < Date.now())
    return res.status(400).json({ message: "OTP expired" });

  if (record.otp !== otp)
    return res.status(400).json({ message: "Invalid OTP" });

  record.verified = true;
  res.json({ message: "OTP verified" });
});
router.post("/complete-signup", async (req, res) => {
  const { name, email, password } = req.body;

  if (!otpStore[email]?.verified)
    return res.status(400).json({ message: "Email not verified" });

  if (!passwordRegex.test(password))
    return res.status(400).json({ message: "Weak password" });

  const hash = await bcrypt.hash(password, 10);

  await User.create({
    name,
    email,
    password: hash
  });

  delete otpStore[email];
  res.json({ message: "Account created successfully" });
});


/* ================= EMAIL CONFIG ================= */
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "koppadidivya01@gmail.com",
    pass: "arvz bihx dgfa pmwa"
  }
});

/* ================= PASSWORD RULE ================= */
const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;

/* ================= LOGIN ================= */

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ message: "Invalid credentials" });

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ message: "Invalid credentials" });

  res.json({ message: "Login success" });
});

/* ================= FORGOT PASSWORD ================= */

router.post("/forgot-password", async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user)
    return res.status(400).json({ message: "Email not registered" });

  const token = crypto.randomBytes(32).toString("hex");
  user.resetToken = token;
  user.resetTokenExpiry = Date.now() + 15 * 60 * 1000;
  await user.save();

  const resetLink = `http://192.168.1.5:3002/api/auth/reset-password/${token}`;

  await transporter.sendMail({
    from: "ClearWave AI <koppadidivya01@gmail.com>",
    to: email,
    subject: "Reset your password",
    html: `
      <div style="font-family:Arial">
        <h3>Password Reset</h3>
        <p>Click the button below to reset your password</p>

        <a href="${resetLink}"
           style="padding:12px 22px;background:#000;color:#fff;
           text-decoration:none;border-radius:6px;display:inline-block">
           Reset Password
        </a>

        <p style="font-size:12px;color:#555;margin-top:14px">
          If you did not request a password reset, please ignore this email.
        </p>
      </div>
    `
  });

  res.json({ message: "Reset link sent to email" });
});

/* ================= RESET PASSWORD PAGE ================= */

router.get("/reset-password/:token", async (req, res) => {
  const user = await User.findOne({
    resetToken: req.params.token,
    resetTokenExpiry: { $gt: Date.now() }
  });

  if (!user) return res.send("<h2>Link expired</h2>");

  res.send(`
<!DOCTYPE html>
<html>
<head>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Reset Password</title>

<link rel="stylesheet"
 href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"/>

<style>
*{box-sizing:border-box}

body{
  margin:0;
  min-height:100vh;
  display:flex;
  justify-content:center;
  align-items:center;
  background:linear-gradient(135deg,#667eea,#764ba2);
  font-family:Arial;
  padding:16px;
}

.box{
  width:100%;
  max-width:380px;
  background:rgba(255,255,255,0.22);
  backdrop-filter:blur(14px);
  padding:24px;
  border-radius:18px;
  color:#fff;
  overflow:hidden;
   margin-top: 0;
}

h3{
  text-align:center;
  margin-top:0;
}

.field{
  position:relative;
  margin-bottom:16px;
}

input{
  width:100%;
  padding:14px 44px 14px 14px;
  border:none;
  border-radius:10px;
  outline:none;
  font-size:14px;
}

.eye{
  position:absolute;
  right:14px;
  top:50%;
  transform:translateY(-50%);
  cursor:pointer;
  color:#000;
}

button{
  width:100%;
  padding:14px;
  border:none;
  border-radius:10px;
  background:#000;
  color:#fff;
  font-size:15px;
  cursor:pointer;
}

.msg{
  text-align:center;
  font-size:13px;
  margin-bottom:10px;
}
</style>
</head>

<body>
<div class="box">
  <h3>Reset Password</h3>

  <div class="msg" id="msg"></div>

  <div class="field">
    <input type="password" id="p1" placeholder="New Password">
    <i class="fa-solid fa-eye-slash eye" onclick="toggle('p1',this)"></i>
  </div>

  <div class="field">
    <input type="password" id="p2" placeholder="Confirm Password">
    <i class="fa-solid fa-eye-slash eye" onclick="toggle('p2',this)"></i>
  </div>

  <button onclick="resetPassword()">Reset Password</button>
</div>

<script>
const regex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&]).{8,}$/;

function toggle(id,icon){
  const input=document.getElementById(id);
  if(input.type==="password"){
    input.type="text";
    icon.classList.remove("fa-eye-slash");
    icon.classList.add("fa-eye");
  }else{
    input.type="password";
    icon.classList.remove("fa-eye");
    icon.classList.add("fa-eye-slash");
  }
}

async function resetPassword(){
  const p1=document.getElementById("p1").value;
  const p2=document.getElementById("p2").value;
  const msg=document.getElementById("msg");

  if(!regex.test(p1)){
    msg.innerText="Password must be strong";
    msg.style.color="red";
    return;
  }

  if(p1!==p2){
    msg.innerText="Passwords do not match";
    msg.style.color="red";
    return;
  }

  const res=await fetch(window.location.href,{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({password:p1})
  });

  const d=await res.json();
  msg.innerText=d.message;
  msg.style.color=res.ok?"lightgreen":"red";
}
</script>
</body>
</html>
`);
});

/* ================= RESET PASSWORD POST ================= */

router.post("/reset-password/:token", async (req, res) => {
  const { password } = req.body;

  if (!passwordRegex.test(password))
    return res.status(400).json({ message: "Weak password" });

  const user = await User.findOne({
    resetToken: req.params.token,
    resetTokenExpiry: { $gt: Date.now() }
  });

  if (!user)
    return res.status(400).json({ message: "Invalid or expired link" });

  user.password = await bcrypt.hash(password, 10);
  user.resetToken = undefined;
  user.resetTokenExpiry = undefined;
  await user.save();

  res.json({ message: "Password reset successful. Login again." });
});

module.exports = router;
