//A2 Images

const  multer = require ('multer');
const {randomUUID} = require('crypto');

const MIME_TYPE_MAP ={
    'image/png' : 'png',
    'image/jpeg' : 'jpeg',
    'image/jpg' : 'jpg',

};

const fileUpload = multer({
    limits: {fileSize: 2 * 1024 * 1024}, //same as imageuploads in fortend

    storage: multer.diskStorage({
        destination: (req, file, callback ) => {
            callback(null, 'uploads');

        },
        //unique file name + the right extension
        filename: (req, file, callback) => {
            const ext = MIME_TYPE_MAP[file.mimetype];
            callback(null, randomUUID() + '.'+ ext );
        }
    }),

    //reject anything that is not allowed image type
   fileFilter: (req, file, callback) => {
    const isValid =!! MIME_TYPE_MAP[file.mimetype];
    const error = isValid ? null : new Error('Only PNG, JPG or WEBP images are allowed');
    callback( error, isValid);
   },
});

module.exports = fileUpload;