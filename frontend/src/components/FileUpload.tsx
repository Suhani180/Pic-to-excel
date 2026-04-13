import { useRef, useState } from "react";

const ALLOWED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp", ".pdf"];
const ACCEPT_VALUE = ALLOWED_EXTENSIONS.join(",");

type FileUploadProps = {
  isLoading: boolean;
  selectedFileName: string | null;
  onFileSelect: (file: File) => void;
};

function hasAllowedExtension(fileName: string): boolean {
  const lower = fileName.toLowerCase();
  return ALLOWED_EXTENSIONS.some((extension) => lower.endsWith(extension));
}

function FileUpload({
  isLoading,
  selectedFileName,
  onFileSelect,
}: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [localError, setLocalError] = useState("");

  const handleValidatedFile = (file: File | null) => {
    if (!file) {
      return;
    }

    if (!hasAllowedExtension(file.name)) {
      setLocalError("Unsupported file type. Use PNG, JPG, JPEG, WEBP, or PDF.");
      return;
    }

    setLocalError("");
    onFileSelect(file);
  };

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    handleValidatedFile(file);

    event.target.value = "";
  };

  const handleBrowseClick = () => {
    inputRef.current?.click();
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0] ?? null;
    handleValidatedFile(file);
  };

  return (
    <section className="panel upload-panel">
      <div className="panel-header">
        <h2>Upload</h2>
        <span className="panel-tag">Ready</span>
      </div>

      <div
        className={`upload-dropzone ${isDragging ? "drag-active" : ""}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        role="button"
        tabIndex={0}
        onClick={handleBrowseClick}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            handleBrowseClick();
          }
        }}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT_VALUE}
          className="hidden-input"
          onChange={handleInputChange}
          disabled={isLoading}
        />

        <div className="upload-icon">{isLoading ? "…" : "↑"}</div>
        <h3>{isLoading ? "Uploading and extracting..." : "Drop a file here"}</h3>
        <p>
          Click to choose a file or drag and drop a document for extraction.
        </p>

        <div className="upload-meta">
          <span>Allowed: PNG, JPG, JPEG, WEBP, PDF</span>
        </div>

        <button
          type="button"
          className="primary-button"
          disabled={isLoading}
          onClick={(event) => {
            event.stopPropagation();
            handleBrowseClick();
          }}
        >
          {isLoading ? "Working..." : "Choose File"}
        </button>

        <div className="selected-file">
          <strong>Selected file:</strong>{" "}
          {selectedFileName ? selectedFileName : "None yet"}
        </div>

        {localError ? <div className="inline-error">{localError}</div> : null}
      </div>
    </section>
  );
}

export default FileUpload;