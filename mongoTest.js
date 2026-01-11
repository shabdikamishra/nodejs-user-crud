const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb+srv://shabdika30:shabdika123@cluster-agrova.www3faq.mongodb.net/?appName=Cluster-agrova",
    { serverSelectionTimeoutMS: 5000 }
  )
  .then(() => {
    console.log("✅ MongoDB CONNECTED");
    process.exit(0);
  })
  .catch(err => {
    console.error("❌ Connection failed");
    console.error(err.message);
    process.exit(1);
  });
