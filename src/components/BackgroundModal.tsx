'use client';
import { useState } from 'react';

interface BackgroundModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (url: string) => void;
  currentUrl: string;
}

export default function BackgroundModal({ isOpen, onClose, onSave, currentUrl }: BackgroundModalProps) {
  const [inputUrl, setInputUrl] = useState(currentUrl);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(inputUrl);
    onClose();
  };

  return (
    // Overlay Hitam Transparan
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 animate-in fade-in duration-200">
      {/* Kotak Modal */}
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Change Background</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="bgUrl" className="block text-sm font-medium text-gray-300 mb-2">
              Image URL (HTTPS only)
            </label>
            <input
              type="url"
              id="bgUrl"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all"
              required
            />
          </div>

          <div className="flex gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-900 font-bold hover:bg-gray-200 transition-colors shadow-lg"
            >
              Save Background
            </button>
          </div>
           {/* Tombol Reset (Optional) */}
           {inputUrl && (
              <button
                type="button"
                onClick={() => { setInputUrl(''); onSave(''); onClose(); }}
                className="text-sm text-red-300 hover:text-red-400 transition-colors text-center mt-2"
              >
                Reset to Default Gradient
              </button>
            )}
        </form>
      </div>
    </div>
  );
}