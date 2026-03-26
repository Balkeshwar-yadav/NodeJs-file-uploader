import express from 'express'
import mongoose from 'mongoose'
import multer from 'multer';
import path from 'path'
const app = express();



//Cloudinary configuration
import { v2 as cloudinary } from 'cloudinary'

cloudinary.config({ 
  cloud_name: 'dgyp3f4dz', 
  api_key: '171428297758584', 
  api_secret: 'A6BqymZW2X-vAfdsDktBkxkpRKo'
});


// mongodb database connection
mongoose.connect("mongodb+srv://root:4089@cluster1.leuoiaz.mongodb.net/",{
    dbName:"Cloudinary"
}).then(()=>console.log("MongoDb connected...!")).catch((err)=>console.log(err));




const storage = multer.diskStorage({
//   destination: './public/uploads',
  filename: function (req, file, cb) {
   
    cb(null, file.fieldname + '-' + Date.now + path.extname(file.originalname))
  },
})

const upload = multer({ storage: storage })

// Mongodb file Schema
const fileSchema = new mongoose.Schema({
    filename:String,
    public_id:String,
    imgUrl:String
});

const File = mongoose.model('cloudinary', fileSchema);
//.................


app.get('/', (req , res)=>{
    res.render("index.ejs",{url:null});
})


app.post('/upload', upload.single('file'), async(req, res) => {
    //  console.log("This is my file",req.file);

    const file = req.file.path

    const cloudinaryResponse = await cloudinary.uploader.upload(file,{
        folder:"NodeJs_cloudinary",
    });

    // Mongodb file upload
    const saveToDB = await File.create({
         filename:file.originalname,
         public_id:cloudinaryResponse.public_id,
         imgUrl:cloudinaryResponse.secure_url
    })
    res.render("index.ejs",{url:cloudinaryResponse.secure_url})
    console.log("cloudinary response ",cloudinaryResponse, saveToDB)
})




app.listen(2000,()=>console.log("Server is running on port 2000"));