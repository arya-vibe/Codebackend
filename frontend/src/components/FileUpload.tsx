import React from "react";
import { FiUpload } from "react-icons/fi";

interface FileUploadProps {
  required?: boolean;
  label?: string;
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  onChange: (files: FileList | null) => void;
  name?: string;
  fileSize?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({
  required = false,
  label,
  accept,
  multiple = false,
  disabled = false,
  onChange,
  name = "file",
  fileSize,
}) => {
  return (
    <div className="flex flex-col space-y-2 w-full max-w-sm">
      {/* Label if provided */}
      {label && <label className="font-semibold text-gray-700">{label}</label>}

      {/* Upload box */}
      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-400 rounded-lg cursor-pointer hover:border-blue-500 transition">
        <FiUpload className="text-gray-500 text-2xl mb-2" />
        <span className="text-gray-500 text-sm">Click to Upload</span>
        <input
          type="file"
          name={name}
          accept={accept}
          multiple={multiple}
          required={required}
          disabled={disabled}
          onChange={(e) => onChange(e.target.files)}
          className="hidden"
        />
      </label>

      {/* File size hint */}
      {fileSize && (
        <p className="text-xs text-gray-500 mt-1">
          Maximum file size: {fileSize}
        </p>
      )}
    </div>
  );
};

export default FileUpload;
