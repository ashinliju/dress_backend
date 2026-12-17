const collecton=require('../model/collectionSchema')

exports.addCollection = async (req, res) => {
    try {
        const {
            dressName,
            category,
            description,
            price,
            discountPrice,
            size,
            color,
            brand,
            stock
        } = req.body;

        if (!dressName || !category || !description || !size || !color || !stock || !price) {
            return res.status(400).json({
                message: "Please fill in all required collection fields."
            });
        }

        // const existingDress = await collecton.findOne({ dressName });

        // if (existingDress) {
        //     return res.status(409).json({
        //         message: "Dress already exists!"
        //     });
        // }

        const image = req.file ? req.file.filename : null;

        if (!image) {
            return res.status(400).json({
                message: "Dress image is required!"
            });
        }

        const newDress = await collecton.create({
            dressName,
            category,
            description,
            price,
            discountPrice,
            size,
            color,
            brand,
            stock,
            image
        });

        res.status(201).json({
            message: "Dress added successfully!",
            data: newDress
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({
            message: "Server Error!",
            error: err.message
        });
    }
};
