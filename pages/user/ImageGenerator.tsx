import React, { useState, useCallback } from 'react';
import { generateImage } from '../../services/geminiService';
import type { AspectRatio, GeneratedImage } from '../../types';
import SkeletalLoader from '../../components/SkeletalLoader';
import ImageCard from '../../components/ImageCard';
// FIX: Import ImageGeneratorIcon to resolve 'Cannot find name' error.
import { ImageGeneratorIcon } from '../../components/Icons';

const aspectRatios: AspectRatio[] = ["1:1", "16:9", "9:16", "4:3", "3:4"];
const stylePresets = ["Cinematic", "Photorealistic", "Anime", "Digital Art", "Fantasy"];

const ImageGenerator: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [negativePrompt, setNegativePrompt] = useState('');
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [style, setStyle] = useState('Cinematic');
    const [isLoading, setIsLoading] = useState(false);
    const [images, setImages] = useState<GeneratedImage[]>([]);
    const [error, setError] = useState<string | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim()) {
            setError("Prompt cannot be empty.");
            return;
        }
        setIsLoading(true);
        setError(null);
        try {
            const fullPrompt = `${prompt}, ${style} style${negativePrompt ? `, avoid ${negativePrompt}` : ''}`;
            const imageUrl = await generateImage(fullPrompt, aspectRatio);
            const newImage: GeneratedImage = {
                id: new Date().toISOString(),
                url: imageUrl,
                prompt: prompt,
                createdAt: new Date().toISOString()
            };
            setImages(prev => [newImage, ...prev]);
        } catch (err: any) {
            setError(err.message || "An unknown error occurred.");
        } finally {
            setIsLoading(false);
        }
    }, [prompt, negativePrompt, aspectRatio, style]);

    const handleDelete = (id: string) => {
        setImages(prev => prev.filter(img => img.id !== id));
    };

    return (
        <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Controls Column */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
                        <h2 className="text-xl font-bold mb-4">Create Your Vision</h2>
                        
                        {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
                        
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-1">Prompt</label>
                                <textarea
                                    id="prompt"
                                    rows={4}
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                    placeholder="e.g., A futuristic city skyline at dusk..."
                                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 focus:ring-purple-500 focus:border-purple-500 transition"
                                />
                            </div>
                            <div>
                                <label htmlFor="negative-prompt" className="block text-sm font-medium text-gray-300 mb-1">Negative Prompt</label>
                                <input
                                    type="text"
                                    id="negative-prompt"
                                    value={negativePrompt}
                                    onChange={(e) => setNegativePrompt(e.target.value)}
                                    placeholder="e.g., blurry, low quality"
                                    className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 focus:ring-purple-500 focus:border-purple-500 transition"
                                />
                            </div>
                            <div>
                                <label htmlFor="aspect-ratio" className="block text-sm font-medium text-gray-300 mb-1">Aspect Ratio</label>
                                <select 
                                  id="aspect-ratio"
                                  value={aspectRatio}
                                  onChange={(e) => setAspectRatio(e.target.value as AspectRatio)}
                                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 focus:ring-purple-500 focus:border-purple-500 transition"
                                >
                                    {aspectRatios.map(ar => <option key={ar} value={ar}>{ar}</option>)}
                                </select>
                            </div>
                             <div>
                                <label htmlFor="style-preset" className="block text-sm font-medium text-gray-300 mb-1">Style Preset</label>
                                <select 
                                  id="style-preset"
                                  value={style}
                                  onChange={(e) => setStyle(e.target.value)}
                                  className="w-full bg-gray-700 border border-gray-600 rounded-lg p-2 focus:ring-purple-500 focus:border-purple-500 transition"
                                >
                                    {stylePresets.map(s => <option key={s} value={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>

                        <button
                            onClick={handleGenerate}
                            disabled={isLoading}
                            className="w-full mt-6 bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg transition-all transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed disabled:scale-100 flex items-center justify-center"
                        >
                            {isLoading ? (
                                <>
                                 <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                  </svg>
                                  Generating...
                                </>
                            ) : (
                                "Generate (1 Credit)"
                            )}
                        </button>
                    </div>
                </div>

                {/* Gallery Column */}
                <div className="lg:col-span-2">
                    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 min-h-[300px]">
                        <h2 className="text-xl font-bold mb-4">Session Gallery</h2>
                        {images.length === 0 && !isLoading && (
                            <div className="text-center py-16 text-gray-400">
                                <ImageGeneratorIcon className="w-16 h-16 mx-auto mb-4" />
                                <p>Your generated images will appear here.</p>
                            </div>
                        )}
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                            {isLoading && <SkeletalLoader />}
                            {images.map(image => (
                                <ImageCard key={image.id} image={image} onDelete={handleDelete} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ImageGenerator;