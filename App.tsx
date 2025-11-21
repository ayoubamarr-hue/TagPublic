import React, { useState } from 'react';
import { FileUpload } from './components/FileUpload';
import { MetadataForm } from './components/MetadataForm';
import { generateMetadataFromImage } from './services/geminiService';
import { DesignMetadata, LoadingState } from './types';
import { Sparkles, Image as ImageIcon, Loader2, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [metadata, setMetadata] = useState<DesignMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelected = async (base64: string, mimeType: string, preview: string) => {
    setImagePreview(preview);
    setLoadingState(LoadingState.ANALYZING);
    setError(null);
    setMetadata(null);

    try {
      const result = await generateMetadataFromImage(base64, mimeType);
      setMetadata(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError("Failed to analyze image. Please ensure your API key is valid and try again.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  return (
    <div className="min-h-screen bg-[#F2F5F8] text-slate-800 font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="bg-blue-600 p-1.5 rounded-lg text-white">
                    <Sparkles size={20} />
                </div>
                <h1 className="text-xl font-bold tracking-tight text-gray-900">TagPublic <span className="text-gray-400 font-normal text-sm ml-2">Metadata Generator</span></h1>
            </div>
             <a href="https://ai.google.dev/gemini-api/docs" target="_blank" rel="noreferrer" className="text-sm text-blue-600 hover:underline">Powered by Gemini</a>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Image & Status */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                    <ImageIcon className="text-gray-500" size={20} />
                    Design Upload
                </h2>
                
                {!imagePreview ? (
                    <FileUpload onImageSelected={handleImageSelected} />
                ) : (
                    <div className="relative group">
                         <img 
                            src={imagePreview} 
                            alt="Uploaded Design" 
                            className="w-full h-auto rounded-lg border border-gray-100 bg-[url('https://www.transparenttextures.com/patterns/checkerboard.png')] bg-gray-100" 
                        />
                         <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-lg">
                             <button 
                                onClick={() => {
                                    setImagePreview(null);
                                    setMetadata(null);
                                    setLoadingState(LoadingState.IDLE);
                                }}
                                className="bg-white text-red-600 px-4 py-2 rounded-full font-medium shadow-lg hover:bg-gray-50"
                             >
                                Remove & Upload New
                             </button>
                         </div>
                    </div>
                )}
            </div>

            {/* Status Panel */}
            {loadingState === LoadingState.ANALYZING && (
                <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl flex flex-col items-center justify-center text-center py-12">
                     <Loader2 className="animate-spin text-blue-600 mb-4" size={32} />
                     <h3 className="font-semibold text-blue-900 text-lg">Analyzing Artwork...</h3>
                     <p className="text-blue-700 text-sm mt-2">Gemini is studying your design to create the perfect tags.</p>
                </div>
            )}

            {loadingState === LoadingState.ERROR && (
                <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-start gap-3">
                    <AlertCircle className="text-red-600 shrink-0 mt-0.5" size={20} />
                    <div>
                        <h3 className="font-semibold text-red-900">Analysis Failed</h3>
                        <p className="text-red-700 text-sm mt-1">{error}</p>
                        <button 
                            onClick={() => setImagePreview(null)}
                            className="mt-3 text-sm font-medium text-red-600 hover:text-red-800 underline"
                        >
                            Try another image
                        </button>
                    </div>
                </div>
            )}
             
             {loadingState === LoadingState.IDLE && !imagePreview && (
                 <div className="p-4 bg-gray-50 rounded-lg text-sm text-gray-500 border border-gray-200">
                     <p className="font-medium text-gray-700 mb-1">Tips for best results:</p>
                     <ul className="list-disc pl-4 space-y-1">
                         <li>Upload clear, high-resolution images.</li>
                         <li>Works best with T-shirt designs and stickers.</li>
                         <li>The AI will detect text, style, and niche.</li>
                     </ul>
                 </div>
             )}
          </div>

          {/* Right Column: Metadata Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200 min-h-[600px]">
                 {metadata ? (
                     <MetadataForm metadata={metadata} />
                 ) : (
                     <div className="h-full flex flex-col items-center justify-center text-gray-300 space-y-4 min-h-[400px]">
                         <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center">
                             <Sparkles className="text-gray-200" size={32} />
                         </div>
                         <p className="text-lg font-medium text-gray-400">Upload a design to generate metadata</p>
                     </div>
                 )}
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;
