
import React, { useState, useCallback, useMemo } from 'react';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import { editImage } from './services/geminiService';
import { fileToBase64 } from './utils/fileUtils';
// FIX: Import SparklesIcon to resolve reference error.
import { UploadIcon, WandIcon, ErrorIcon, SparklesIcon } from './components/icons';
import type { EditImageResult } from './types';


const ImageContainer: React.FC<{ title: string; imageUrl: string | null; children?: React.ReactNode }> = ({ title, imageUrl, children }) => (
    <div className="w-full lg:w-1/2 p-4 flex flex-col items-center">
        <h3 className="text-2xl font-semibold text-slate-300 mb-4">{title}</h3>
        <div className="aspect-square w-full rounded-xl bg-slate-800 border-2 border-dashed border-slate-600 flex justify-center items-center overflow-hidden relative">
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="w-full h-full object-contain animate-fade-in" />
            ) : (
                children
            )}
        </div>
    </div>
);


const App: React.FC = () => {
    const [originalFile, setOriginalFile] = useState<File | null>(null);
    const [editPrompt, setEditPrompt] = useState<string>('');
    const [result, setResult] = useState<EditImageResult | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const originalImageUrl = useMemo(() => {
        if (!originalFile) return null;
        return URL.createObjectURL(originalFile);
    }, [originalFile]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setOriginalFile(file);
            setResult(null);
            setError(null);
        }
    };

    const handleGenerate = useCallback(async () => {
        if (!originalFile || !editPrompt.trim()) {
            setError("Please upload an image and provide an edit prompt.");
            return;
        }

        setIsLoading(true);
        setError(null);
        setResult(null);

        try {
            const base64Image = await fileToBase64(originalFile);
            const apiResult = await editImage(base64Image, originalFile.type, editPrompt);
            setResult(apiResult);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : "An unexpected error occurred.";
            setError(`Generation failed: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    }, [originalFile, editPrompt]);
    
    const isGenerateDisabled = !originalFile || !editPrompt.trim() || isLoading;

    return (
        <div className="min-h-screen bg-slate-900 text-white font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                {/* Controls Section */}
                <div className="bg-slate-800/50 rounded-xl p-6 mb-8 border border-slate-700 animate-fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                        <div>
                            <label htmlFor="file-upload" className="block text-sm font-medium text-slate-300 mb-2">1. Upload your image</label>
                            <label
                                htmlFor="file-upload"
                                className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-slate-600 rounded-lg cursor-pointer hover:bg-slate-700 hover:border-brand-primary transition-colors"
                            >
                                <UploadIcon className="w-5 h-5 mr-2 text-slate-400" />
                                <span className="text-slate-300">{originalFile ? originalFile.name : 'Choose a file'}</span>
                            </label>
                             <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/png, image/jpeg, image/webp" />
                        </div>
                        <div>
                            <label htmlFor="prompt" className="block text-sm font-medium text-slate-300 mb-2">2. Describe your edit</label>
                            <div className="relative">
                                <textarea
                                    id="prompt"
                                    rows={2}
                                    className="w-full bg-slate-900 border border-slate-600 rounded-lg p-3 pr-40 focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition resize-none"
                                    placeholder="e.g., 'add a birthday hat on the cat'"
                                    value={editPrompt}
                                    onChange={(e) => setEditPrompt(e.target.value)}
                                />
                                <button
                                    onClick={handleGenerate}
                                    disabled={isGenerateDisabled}
                                    className="absolute top-1/2 right-3 -translate-y-1/2 flex items-center gap-2 px-4 py-2 bg-brand-primary text-white font-semibold rounded-md shadow-md hover:bg-indigo-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-all duration-200"
                                >
                                    <WandIcon />
                                    Generate
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg relative mb-8 flex items-center animate-fade-in" role="alert">
                        <ErrorIcon className="w-5 h-5 mr-3"/>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                {/* Image Display Section */}
                <div className="flex flex-col lg:flex-row -m-4 relative">
                    {isLoading && <LoadingSpinner />}
                    
                    <ImageContainer title="Original" imageUrl={originalImageUrl}>
                         <div className="text-center text-slate-500">
                             <UploadIcon className="w-16 h-16 mx-auto" />
                             <p>Your image will appear here</p>
                         </div>
                    </ImageContainer>

                    <ImageContainer title="Edited" imageUrl={result?.imageUrl || null}>
                         <div className="text-center text-slate-500">
                            <SparklesIcon className="w-16 h-16 mx-auto" />
                            <p>Your edited image will appear here</p>
                         </div>
                    </ImageContainer>
                </div>
                
                {result?.text && (
                    <div className="mt-8 bg-slate-800/50 rounded-xl p-6 border border-slate-700 animate-fade-in">
                        <h3 className="text-xl font-semibold text-brand-secondary mb-2">AI Response:</h3>
                        <p className="text-slate-300 whitespace-pre-wrap">{result.text}</p>
                    </div>
                )}

            </main>
        </div>
    );
};

export default App;
