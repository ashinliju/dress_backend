const User=require('../model/userSchema')
const collecton=require('../model/collectionSchema')

// exports.addCollection = async (req, res) => {
//     try {
//         const {
//             dressName,
//             category,
//             description,
//             price,
//             discountPrice,
//             size,
//             color,
//             brand,
//             stock
//         } = req.body;

//         const existingDress = await collecton.findOne({ dressName });

//         if (existingDress) {
//             return res.status(409).json({
//                 message: "Dress already exists!"
//             });
//         }

//         const image = req.file ? req.file.filename : null;

//         if (!image) {
//             return res.status(400).json({
//                 message: "Dress image is required!"
//             });
//         }

//         const newDress = await collecton.create({
//             dressName,
//             category,
//             description,
//             price,
//             discountPrice,
//             size,
//             color,
//             brand,
//             stock,
//             image
//         });

//         res.status(201).json({
//             message: "Dress added successfully!",
//             data: newDress
//         });

//     } catch (err) {
//         console.log(err);
//         res.status(500).json({
//             message: "Server Error!",
//             error: err.message
//         });
//     }
// };


exports.getCollections = async (req, res) => {
  try {
    const collections = await collecton.find();

    return res.status(200).json({
      message: "Collections fetched successfully",
      data: collections
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({
      message: "Server Error",
      error: err.message
    });
  }
};