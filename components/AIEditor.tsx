
import React, { useState, useRef } from 'react';
import { editImageWithGemini } from '../services/geminiService';
import { EditorState } from '../types';

const AIEditor: React.FC = () => {
  const [sourceImage, setSourceImage] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [status, setStatus] = useState<EditorState>(EditorState.IDLE);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setSourceImage(event.target?.result as string);
        setEditedImage(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGrade = async () => {
    if (!sourceImage || !prompt) return;

    setStatus(EditorState.PROCESSING);
    setError(null);

    try {
      const result = await editImageWithGemini(sourceImage, prompt);
      setEditedImage(result);
      setStatus(EditorState.COMPLETED);
    } catch (err: any) {
      setError(err.message || "Failed to process image.");
      setStatus(EditorState.ERROR);
    }
  };

  const reset = () => {
    setSourceImage(null);
    setEditedImage(null);
    setPrompt('');
    setStatus(EditorState.IDLE);
    setError(null);
  };

  return (
    <section id="ai-editor" className="py-32 bg-neutral-950 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          <div className="sticky top-24">
            <h2 className="text-blue-500 font-bold tracking-[0.3em] uppercase mb-4 text-sm">AI Color Lab</h2>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Test My Grading <span className="italic">Vision</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Experience my look-development process instantly. Upload a raw frame and describe the aesthetic you desire (e.g., "Muted vintage film", "Cyberpunk neon", "High contrast warmth"). My custom-trained AI model will interpret your vision.
            </p>

            <div className="space-y-6">
              <div className="bg-white/5 p-6 rounded-lg border border-white/10">
                <label className="block text-xs font-bold tracking-widest uppercase text-gray-500 mb-3">Vision Prompt</label>
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., Apply a heavy retro 35mm film grain and teal-orange split tone..."
                  className="w-full bg-black border border-white/10 rounded p-4 text-white focus:outline-none focus:border-blue-500 min-h-[100px] resize-none"
                  disabled={status === EditorState.PROCESSING}
                />
              </div>

              {!sourceImage ? (
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-6 border-2 border-dashed border-white/20 hover:border-blue-500 rounded-lg flex flex-col items-center justify-center space-y-2 transition-all group"
                >
                  <svg className="w-8 h-8 text-gray-500 group-hover:text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  <span className="text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-white">Upload Reference Frame</span>
                  <input type="file" ref={fileInputRef} onChange={handleFileUpload} className="hidden" accept="image/*" />
                </button>
              ) : (
                <div className="flex gap-4">
                  <button 
                    onClick={handleGrade}
                    disabled={status === EditorState.PROCESSING || !prompt}
                    className={`flex-1 py-4 font-bold rounded uppercase tracking-widest text-sm transition-all ${
                      status === EditorState.PROCESSING 
                        ? 'bg-gray-700 cursor-not-allowed' 
                        : 'bg-blue-600 hover:bg-blue-500 text-white'
                    }`}
                  >
                    {status === EditorState.PROCESSING ? 'Applying Grade...' : 'Render Vision'}
                  </button>
                  <button 
                    onClick={reset}
                    className="px-6 py-4 border border-white/10 hover:bg-white/5 rounded text-white transition-all uppercase tracking-widest text-xs"
                  >
                    Reset
                  </button>
                </div>
              )}
              
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 text-sm rounded">
                  {error}
                </div>
              )}
            </div>
          </div>

          <div className="relative aspect-square lg:aspect-auto lg:h-[700px] bg-black rounded-xl overflow-hidden border border-white/10 group shadow-2xl">
            {!sourceImage && !editedImage && (
              <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-8">
                <div className="w-20 h-20 border border-white/10 rounded-full flex items-center justify-center mb-6">
                  <svg className="w-10 h-10 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-gray-500 font-serif text-xl">Monitor Ready</h3>
                <p className="text-gray-600 max-w-xs mt-2">Waiting for input signal. Upload a frame to start the grading process.</p>
              </div>
            )}

            {sourceImage && !editedImage && (
              <div className="h-full w-full relative">
                <img src={sourceImage} alt="Source" className="w-full h-full object-contain" />
                <div className="absolute top-4 left-4 bg-black/50 px-3 py-1 text-[10px] font-bold tracking-widest text-white rounded">ORIGINAL LOG</div>
                {status === EditorState.PROCESSING && (
                  <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-12">
                    <div className="w-16 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                      <div className="h-full bg-blue-500 animate-[loading_1.5s_ease-in-out_infinite]"></div>
                    </div>
                    <span className="text-xs font-bold tracking-[0.3em] uppercase text-blue-400 animate-pulse">Analyzing Luminescence...</span>
                  </div>
                )}
              </div>
            )}

            {editedImage && (
              <div className="h-full w-full relative">
                <img src={editedImage} alt="Graded" className="w-full h-full object-contain" />
                <div className="absolute top-4 left-4 bg-blue-600 px-3 py-1 text-[10px] font-bold tracking-widest text-white rounded">AI GRADE APPLIED</div>
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md p-4 rounded-lg border border-white/10 max-w-xs">
                  <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">Vision applied:</p>
                  <p className="text-xs italic text-white line-clamp-2">"{prompt}"</p>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
      <style>{`
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </section>
  );
};

export default AIEditor;
