const cloudinary = require("cloudinary").v2;

exports.uploadImageToCloudinary = async (file, folder, height, quality) => {
    try {
        const options = { folder };

        // optional transformations
        if (height) {
            options.height = height;
        }

        if (quality) {
            options.quality = quality;
        }

        // auto detect resource type (image, video, etc.)
        options.resource_type = "auto";

        return await cloudinary.uploader.upload(file.tempFilePath, options);

    } catch (error) {
        console.error("Cloudinary Upload Error:", error);
        throw error;
    }
};



/* 🧠 How this function works (Simple Understanding)

        Frontend → sends file
                ↓
        Backend (req.files)
                ↓
        This function called
                ↓
        Cloudinary upload API
                ↓
        Returns URL + metadata

*/