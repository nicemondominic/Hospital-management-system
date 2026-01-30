const bcrypt = require("bcryptjs");

bcrypt.hash("kali@123", 10).then(hash => {
  console.log(hash);
});