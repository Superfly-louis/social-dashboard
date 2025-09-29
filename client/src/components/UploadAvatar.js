import React from 'react';

export default function UploadAvatar({ onChange, currentAvatar }) {
  const inputRef = React.useRef(null);
  const [preview, setPreview] = React.useState(currentAvatar);

  // Update preview when currentAvatar changes
  React.useEffect(() => {
    setPreview(currentAvatar);
  }, [currentAvatar]);

  function handlePick() {
    inputRef.current?.click();
  }

  function handleFile(e) {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreview(url);
      onChange && onChange(file);
    }
  }

  return (
    <div className="flex flex-col items-start gap-3" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
      <span className="text-sm font-medium text-gray-700">Your Profile Picture</span>
      <button 
        onClick={handlePick} 
        type="button" 
        className="flex h-32 w-32 items-center justify-center rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 text-gray-500 hover:bg-gray-100 transition-colors"
      >
        {preview ? (
          <img src={preview} alt="avatar" className="h-full w-full rounded-lg object-cover" />
        ) : (
          <div className="flex flex-col items-center text-center">
            <div className="mb-2 inline-flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
              <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <span className="text-xs text-gray-500 leading-tight">Upload your photo</span>
          </div>
        )}
      </button>
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
    </div>
  );
}




