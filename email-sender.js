const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'my-email@gmail.com',
    pass: 'my-app-password'
  }
});

const mailOptions = {
  from: 'my-email@gmail.com',
  to: 'my-email@gmail.com',
  subject: 'Sending Email using Node.js',
  text: 'Hello from Node.js!'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    console.log(error);
  } else {
    console.log('Email sent: ' + info.response);
  }
});