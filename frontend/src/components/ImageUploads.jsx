import React, { useRef, useState} from "react";

const MAX_SIZE = 2 * 1024 * 1024; 
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

//
const ImageUpload = props => {

    const [previewUrl, setPreviewUrl] = useState(null);

   

//a message shown when the picture in not valid    
    const [error, setError] = useState();
    
//a reference to the hidden file input, so a button can open it
    const filePickerRef = useRef();

//URL of new chosen file
const imageToShow = previewUrl || props.existingImage || null;     

const pickHandler = (event) => {   //USED AI TO FIX
      
    const pickedFile = event.target.files[0];

        if (!pickedFile) return;

        if(!ALLOWED_TYPES.includes(pickedFile.type)){
            setError("Only JPG, PNG or WEBP images are allowed.");
            props.onInput(null); // tell the form there is no valid file
            return;   
       }
       if(pickedFile.size > MAX_SIZE){
        setError("Image must be 2 MB or smaller.");
        props.onInput(null);
        return;
       }
       setError("");

       //making a temporay URL so the browswer can preview the file
       setPreviewUrl(URL.createObjectURL(pickedFile));

       props.onInput(pickedFile); //send the file to the parent page
    };

    const pickImageHandler = () => {
        filePickerRef.current.click(); //.current is required
    };
    return(
        <div className="">
            <input id={props.id} 
            ref={filePickerRef}
            style={{display: 'none'}}
            type="file" 
            accept=".jpg,.png,.jpeg,.webp"
            onChange={pickHandler}
             />

             {/**USED AI TO CORRECT */}
        {imageToShow ? (     
         <img
            src={imageToShow}
            alt="Profile preview"
            className="w-24 h-24 rounded-full object-cover mb-2"
         />
        ) : (
            <p className="text-sm text-slate-500 mb-2">No image selected</p>
        )}    
            <button type="button" onClick={pickImageHandler} className="btn-primary">
                Pick Image
            </button>
            {error && (
                <p role="alert" className="text-sm text-red-700 mt-1">
                    {error}
                </p>
            )}
        </div>   

        
    );
};

export default ImageUpload;