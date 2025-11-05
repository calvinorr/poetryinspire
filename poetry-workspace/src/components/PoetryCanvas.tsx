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
        className="relative w-full h-96 bg-white/60 rounded-xl border-2 border-dashed border-amber-300 overflow-hidden cursor-pointer"
        onClick={handleCanvasClick}
        onDoubleClick={handleCanvasDoubleClick}
        style={{ minHeight: '600px' }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="dots" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="1" fill="#d97706" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots)" />
          </svg>
        </div>

        {/* Helper Text */}
        {cards.length === 0 && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-amber-600">
              <p className="text-lg mb-2">Your poetry canvas awaits...</p>
              <p className="text-sm opacity-75">Double-click to add a thought, or use quick capture above</p>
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
        <div className="absolute bottom-4 left-4 text-xs text-amber-600 opacity-50">
          {cards.length} {cards.length === 1 ? 'fragment' : 'fragments'}
        </div>
      </div>

      {/* Card Type Legend */}
      <div className="mt-4 flex flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-blue-100 border border-blue-300 rounded"></div>
          <span>Words</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-green-100 border border-green-300 rounded"></div>
          <span>Phrases</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-purple-100 border border-purple-300 rounded"></div>
          <span>Lines</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-orange-100 border border-orange-300 rounded"></div>
          <span>Themes</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 bg-pink-100 border border-pink-300 rounded"></div>
          <span>Inspiration</span>
        </div>
      </div>
    </div>
  );
}