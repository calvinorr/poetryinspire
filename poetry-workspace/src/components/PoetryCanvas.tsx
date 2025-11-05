import { useState } from 'react';
import { PoetryCard, type PoetryCardData } from './PoetryCard';

interface PoetryCanvasProps {
  cards: PoetryCardData[];
  onCardsChange: (cards: PoetryCardData[]) => void;
  onQuickCapture: (content: string, x: number, y: number) => void;
}

export function PoetryCanvas({ cards, onCardsChange, onQuickCapture }: PoetryCanvasProps) {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const updateCard = (id: string, updates: Partial<PoetryCardData>) => {
    const updatedCards = cards.map(card => 
      card.id === id ? { ...card, ...updates } : card
    );
    onCardsChange(updatedCards);
  };

  const deleteCard = (id: string) => {
    const updatedCards = cards.filter(card => card.id !== id);
    onCardsChange(updatedCards);
    if (selectedCard === id) {
      setSelectedCard(null);
    }
  };

  const handleCanvasClick = (e: React.MouseEvent) => {
    // Only handle clicks on the canvas itself, not on cards
    if (e.target === e.currentTarget) {
      setSelectedCard(null);
    }
  };

  const handleCanvasDoubleClick = (e: React.MouseEvent) => {
    // Create a new card at the double-click position
    if (e.target === e.currentTarget) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      onQuickCapture('', x - 50, y - 25); // Center the card on click
    }
  };

  return (
    <div className="relative">
      {/* Canvas Background */}
      <div
        className="relative w-full bg-white/70 backdrop-blur-sm rounded-2xl border-2 border-dashed border-primary-300/50 overflow-hidden cursor-pointer shadow-soft hover:shadow-medium transition-all duration-300"
        onClick={handleCanvasClick}
        onDoubleClick={handleCanvasDoubleClick}
        style={{ minHeight: '700px' }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1" fill="currentColor" className="text-primary-600" />
              </pattern>
              <pattern id="grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-primary-400" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-50/20 via-transparent to-accent-50/20 pointer-events-none"></div>

        {/* Helper Text */}
        {cards.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center animate-fade-in">
            <div className="text-center max-w-md px-4">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl flex items-center justify-center shadow-soft">
                <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                </svg>
              </div>
              <h3 className="text-xl font-display font-semibold text-gray-700 mb-3">
                Your poetry canvas awaits
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-2">
                Double-click anywhere to add a thought, or use the quick capture above
              </p>
              <div className="inline-flex items-center gap-2 text-xs text-primary-600 bg-primary-50 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 bg-primary-500 rounded-full animate-pulse"></span>
                Start creating
              </div>
            </div>
          </div>
        )}

        {/* Poetry Cards */}
        {cards.map(card => (
          <PoetryCard
            key={card.id}
            card={card}
            onUpdate={updateCard}
            onDelete={deleteCard}
            isSelected={selectedCard === card.id}
            onSelect={setSelectedCard}
          />
        ))}

        {/* Canvas Info */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <div className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full shadow-soft border border-gray-200">
            <span className="text-xs font-medium text-gray-600">
              {cards.length} {cards.length === 1 ? 'fragment' : 'fragments'}
            </span>
          </div>
        </div>

        {/* Quick Hint */}
        <div className="absolute bottom-4 right-4 text-xs text-gray-400 opacity-0 hover:opacity-100 transition-opacity">
          <div className="bg-white/80 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-soft border border-gray-200">
            Double-click to create
          </div>
        </div>
      </div>

      {/* Card Type Legend */}
      <div className="mt-6 p-4 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-200 shadow-soft">
        <h4 className="text-xs font-semibold text-gray-700 uppercase tracking-wider mb-3">Card Types</h4>
        <div className="flex flex-wrap gap-3 text-xs">
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-4 h-4 bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-300 rounded shadow-sm group-hover:shadow-md transition-shadow"></div>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Words</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-4 h-4 bg-gradient-to-br from-green-50 to-green-100 border border-green-300 rounded shadow-sm group-hover:shadow-md transition-shadow"></div>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Phrases</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-4 h-4 bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-300 rounded shadow-sm group-hover:shadow-md transition-shadow"></div>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Lines</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-4 h-4 bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-300 rounded shadow-sm group-hover:shadow-md transition-shadow"></div>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Themes</span>
          </div>
          <div className="flex items-center gap-2 group cursor-default">
            <div className="w-4 h-4 bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-300 rounded shadow-sm group-hover:shadow-md transition-shadow"></div>
            <span className="text-gray-600 group-hover:text-gray-900 transition-colors">Inspiration</span>
          </div>
        </div>
      </div>
    </div>
  );
}