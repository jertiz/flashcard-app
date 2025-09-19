import React from "react";

type UploadProps = {
    file: File | null;
    setFile: React.Dispatch<React.SetStateAction<File | null>>;
  };
  
  const Upload: React.FC<UploadProps> = ({ file, setFile }) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        setFile(e.target.files[0]);
      }
    };
  
    const handleUpload = () => {
      if (!file) {
        alert("Please select a file first!");
        return;
      }
      console.log("Uploading file:", file);
      alert(`File "${file.name}" ready to be uploaded!`);
    };
  
    return (
      <div className="max-w-md mx-auto my-8 p-6 bg-white rounded-xl shadow-md">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Upload a File</h2>
  
        <input
          type="file"
          onChange={handleFileChange}
          className="block mb-4 w-full text-sm text-gray-500
                     file:mr-4 file:py-2 file:px-4
                     file:rounded-full file:border-0
                     file:text-sm file:font-semibold
                     file:bg-blue-500 file:text-white
                     hover:file:bg-blue-600"
        />
  
        <button
          onClick={handleUpload}
          className="w-full py-2 px-4 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
        >
          Upload
        </button>
  
        {file && <p className="mt-2 text-gray-700">Selected file: {file.name}</p>}
      </div>
    );
  };
  
  export default Upload;
  