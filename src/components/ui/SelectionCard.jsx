export default function SelectionCard({ icon, title, isSelected, onClick, className = '' }) {
  return (
    <div 
      onClick={onClick}
      className={`relative p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
        isSelected 
          ? 'bg-blue-900/20 border-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.15)]' 
          : 'bg-slate-900 border-slate-800 hover:border-slate-600 hover:bg-slate-800/50'
      } ${className}`}
    >
      <div className="flex items-center gap-3">
        <div className={`text-2xl ${isSelected ? 'scale-110' : ''} transition-transform`}>
          {icon}
        </div>
        <span className={`font-medium text-sm ${isSelected ? 'text-blue-100' : 'text-slate-300'}`}>
          {title}
        </span>
      </div>
      
      {isSelected && (
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />
      )}
    </div>
  );
}
