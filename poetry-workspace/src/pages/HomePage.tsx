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
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-accent-50 to-primary-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-soft">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center shadow-medium">
                <FileText size={20} className="text-white" />
              </div>
              <h1 className="text-2xl font-display font-bold bg-gradient-to-r from-primary-700 to-primary-900 bg-clip-text text-transparent">
                Poetry Workspace
              </h1>
            </div>

            <div className="flex items-center gap-3">
              {/* Quick Capture */}
              <form onSubmit={handleQuickCapture} className="flex items-center gap-2">
                <input
                  type="text"
                  value={quickCapture}
                  onChange={(e) => setQuickCapture(e.target.value)}
                  placeholder="Capture a thought..."
                  className="w-72 input-field text-sm"
                />
                <button
                  type="submit"
                  className="p-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-soft hover:shadow-medium hover:scale-105 active:scale-95"
                >
                  <PlusCircle size={18} />
                </button>
              </form>

              {/* User Profile */}
              <UserProfile />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10">
        {/* Welcome Section */}
        <div className="text-center py-12 animate-fade-in">
          <h2 className="text-5xl font-display font-bold bg-gradient-to-r from-primary-800 via-primary-600 to-accent-700 bg-clip-text text-transparent mb-5 leading-tight">
            Your Creative Canvas Awaits
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            Capture fleeting thoughts, arrange them like notes on a corkboard,
            and watch your poetry emerge organically.
          </p>

          <div className="flex justify-center gap-4 mb-12">
            <button className="btn-primary flex items-center gap-2 group">
              <PlusCircle size={20} className="group-hover:rotate-90 transition-transform duration-300" />
              New Poem Canvas
            </button>
            <button className="btn-secondary flex items-center gap-2 group">
              <FileText size={20} className="group-hover:scale-110 transition-transform duration-200" />
              View Projects
            </button>
          </div>
        </div>

        {/* Poetry Canvas */}
        <div className="animate-slide-up">
          <PoetryCanvas
            cards={cards}
            onCardsChange={setCards}
            onQuickCapture={addCard}
          />
        </div>
      </main>

      {/* Decorative Elements */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary-400 via-accent-400 to-primary-400 opacity-50"></div>
    </div>
  );
}