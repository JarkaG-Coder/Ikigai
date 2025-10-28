import { categoryInfo, intersectionInfo, QuestionCategory } from '@/data/ikigaiQuestions';

interface IkigaiDiagramProps {
  answers: Record<string, string>;
  intersections: Record<string, string>;
  ikigai: string;
  compact?: boolean;
}

export function IkigaiDiagram({ answers, intersections, ikigai, compact = false }: IkigaiDiagramProps) {
  const getCategoryAnswers = (category: QuestionCategory) => {
    return Object.entries(answers)
      .filter(([id]) => id.startsWith(category))
      .map(([, answer]) => answer)
      .join('\n')
      .split('\n')
      .filter(line => line.trim())
      .slice(0, compact ? 3 : 5);
  };

  const size = compact ? 'w-[800px]' : 'w-full max-w-5xl';
  const textSize = compact ? 'text-xs' : 'text-sm';
  const headingSize = compact ? 'text-sm' : 'text-base';

  return (
    <div className={`${size} mx-auto bg-white rounded-2xl shadow-2xl p-8 md:p-12`} id="ikigai-diagram" data-testid="ikigai-diagram">
      <svg viewBox="0 0 800 800" className="w-full h-auto">
        {/* Define gradients and shadows */}
        <defs>
          <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3"/>
            <feOffset dx="0" dy="2" result="offsetblur"/>
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.2"/>
            </feComponentTransfer>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <linearGradient id="roseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffe4e6" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>

          <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#dbeafe" />
            <stop offset="100%" stopColor="#bfdbfe" />
          </linearGradient>

          <linearGradient id="emeraldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d1fae5" />
            <stop offset="100%" stopColor="#a7f3d0" />
          </linearGradient>

          <linearGradient id="amberGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef3c7" />
            <stop offset="100%" stopColor="#fde68a" />
          </linearGradient>
        </defs>

        {/* Four main circles */}
        {/* Top - What You Love (Rose) */}
        <circle cx="400" cy="250" r="180" fill="url(#roseGradient)" opacity="0.7" filter="url(#shadow)" />
        
        {/* Left - What You Are Good At (Blue) */}
        <circle cx="250" cy="400" r="180" fill="url(#blueGradient)" opacity="0.7" filter="url(#shadow)" />
        
        {/* Right - What You Can Be Paid For (Emerald) */}
        <circle cx="550" cy="400" r="180" fill="url(#emeraldGradient)" opacity="0.7" filter="url(#shadow)" />
        
        {/* Bottom - What The World Needs (Amber) */}
        <circle cx="400" cy="550" r="180" fill="url(#amberGradient)" opacity="0.7" filter="url(#shadow)" />

        {/* Center highlight - Ikigai */}
        <circle cx="400" cy="400" r="90" fill="#ffffff" opacity="0.95" filter="url(#shadow)" stroke="#6366f1" strokeWidth="3" />
        
        {/* Category Labels (outside circles) */}
        {/* Top - What You Love */}
        <text x="400" y="50" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#881337">
          ❤️ What You LOVE
        </text>
        
        {/* Left - What You Are Good At */}
        <text x="50" y="400" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#1e3a8a" transform="rotate(-90 50 400)">
          ⭐ What You Are GOOD AT
        </text>
        
        {/* Right - What You Can Be Paid For */}
        <text x="750" y="400" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#065f46" transform="rotate(90 750 400)">
          💰 What You Can Be PAID FOR
        </text>
        
        {/* Bottom - What The World Needs */}
        <text x="400" y="780" textAnchor="middle" fontSize="20" fontWeight="bold" fill="#78350f">
          🌍 What The World NEEDS
        </text>

        {/* Intersection Labels */}
        {/* Top-Left: Passion */}
        <text x="280" y="280" textAnchor="middle" fontSize="16" fontWeight="600" fill="#7c3aed">
          Passion
        </text>
        
        {/* Top-Right: Mission */}
        <text x="520" y="280" textAnchor="middle" fontSize="16" fontWeight="600" fill="#ea580c">
          Mission
        </text>
        
        {/* Bottom-Left: Profession */}
        <text x="280" y="520" textAnchor="middle" fontSize="16" fontWeight="600" fill="#4f46e5">
          Profession
        </text>
        
        {/* Bottom-Right: Vocation */}
        <text x="520" y="520" textAnchor="middle" fontSize="16" fontWeight="600" fill="#0d9488">
          Vocation
        </text>

        {/* Center: IKIGAI */}
        <text x="400" y="390" textAnchor="middle" fontSize="24" fontWeight="bold" fill="#4f46e5">
          IKIGAI
        </text>
        <text x="400" y="415" textAnchor="middle" fontSize="12" fill="#6366f1" fontStyle="italic">
          Your Purpose
        </text>
      </svg>

      {/* Legend with actual content */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Four Main Areas */}
        <div className="space-y-4">
          <h3 className={`${headingSize} font-bold text-gray-900 mb-3`}>Core Areas</h3>
          
          {(['love', 'good-at', 'paid-for', 'world-needs'] as QuestionCategory[]).map((cat) => {
            const info = categoryInfo[cat];
            const categoryAnswers = getCategoryAnswers(cat);
            return (
              <div key={cat} className={`${info.color} rounded-lg p-3 border`}>
                <h4 className={`${textSize} font-semibold ${info.textColor} mb-1 flex items-center`}>
                  <span className="mr-1">{info.icon}</span>
                  {info.title}
                </h4>
                <ul className={`${textSize} text-gray-700 space-y-0.5`}>
                  {categoryAnswers.slice(0, 3).map((answer, i) => (
                    <li key={i} className="truncate">• {answer}</li>
                  ))}
                  {categoryAnswers.length > 3 && (
                    <li className="text-gray-500 italic">+ {categoryAnswers.length - 3} more...</li>
                  )}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Intersections */}
        <div className="space-y-4">
          <h3 className={`${headingSize} font-bold text-gray-900 mb-3`}>Intersections</h3>
          
          {(['passion', 'mission', 'vocation', 'profession'] as const).map((type) => {
            const info = intersectionInfo[type];
            return (
              <div key={type} className={`${info.color} rounded-lg p-3 border`}>
                <h4 className={`${textSize} font-semibold ${info.textColor} mb-1`}>
                  {info.title}
                </h4>
                <p className={`${textSize} text-gray-700`}>
                  {intersections[type]}
                </p>
              </div>
            );
          })}

          {/* Final Ikigai */}
          <div className="bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg p-4 border-2 border-indigo-300">
            <h4 className={`${headingSize} font-bold text-indigo-900 mb-2 flex items-center`}>
              ✨ Your Ikigai
            </h4>
            <p className={`${compact ? 'text-sm' : 'text-base'} text-gray-800 font-medium leading-relaxed`}>
              {ikigai}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
