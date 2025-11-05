import { useState } from 'react';
import { PlusCircle, FileText } from 'lucide-react';
import { PoetryCanvas } from '../components/PoetryCanvas';
import { UserProfile } from '../components/UserProfile';
import type { PoetryCardData } from '../components/PoetryCard';
import { generateId } from '../utils/generateId';

export function HomePage() {
  const [quickCapture, setQuickCapture] = useState('');
  const [cards, setCards] = useState<PoetryCardData[]>([
    // Demo card
    {
      id: 'demo-1',
      content: 'autumn leaves like copper coins',
      type: 'phrase',
      x: 200,
      y: 150,
    }
  ]);

  const handleQuickCapture = (e: React.FormEvent) => {
    e.preventDefault();
    if (quickCapture.trim()) {
      addCard(quickCapture, 100 + Math.random() * 200, 100 + Math.random() * 200);
      setQuickCapture('');
    }
  };

  const addCard = (content: string, x: number, y: number) => {
    // Smart type detection based on content
    let type: PoetryCardData['type'] = 'phrase';
    
    if (content.split(' ').length === 1) {
      type = 'word';
    } else if (content.includes('\n') || content.length > 50) {
      type = 'line';
    } else if (content.toLowerCase().includes('theme:') || content.toLowerCase().includes('mood:')) {
      type = 'theme';
    } else if (content.toLowerCase().includes('inspiration:') || content.startsWith('"')) {
      type = 'inspiration';
    }

    const newCard: PoetryCardData = {
      id: generateId(),
      content: content.trim(),
      type,
      x,
      y,
    };

    setCards(prev => [...prev, newCard]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-amber-200 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <h1 className="text-2xl font-bold text-amber-900">Poetry Workspace</h1>
          
          <div className="flex items-center gap-4">
            {/* Quick Capture */}
            <form onSubmit={handleQuickCapture} className="flex items-center gap-2">
              <input
                type="text"
                value={quickCapture}
                onChange={(e) => setQuickCapture(e.target.value)}
                placeholder="Capture a thought..."
                className="px-4 py-2 rounded-lg border border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-500 bg-white/90"
              />
              <button
                type="submit"
                className="p-2 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors"
              >
                <PlusCircle size={20} />
              </button>
            </form>
            
            {/* User Profile */}
            <UserProfile />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="text-center py-16">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">
            Your Creative Canvas Awaits
          </h2>
          <p className="text-xl text-amber-700 mb-8 max-w-2xl mx-auto">
            Capture fleeting thoughts, arrange them like notes on a corkboard, 
            and watch your poetry emerge organically.
          </p>
          
          <div className="flex justify-center gap-4">
            <button className="flex items-center gap-2 bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors">
              <PlusCircle size={20} />
              New Poem Canvas
            </button>
            <button className="flex items-center gap-2 border border-amber-600 text-amber-600 px-6 py-3 rounded-lg hover:bg-amber-50 transition-colors">
              <FileText size={20} />
              View Projects
            </button>
          </div>
        </div>

        {/* Poetry Canvas */}
        <PoetryCanvas 
          cards={cards}
          onCardsChange={setCards}
          onQuickCapture={addCard}
        />
      </main>
    </div>
  );
}