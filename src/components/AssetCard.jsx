import { ChevronRight, Plus, Check } from 'lucide-react'

export default function AssetCard({ asset, isSelected, onToggle, disabled }) {
  return (
    <div
      className={`relative border rounded-xl p-4 transition-all ${
        isSelected
          ? 'border-primary bg-accent-light ring-1 ring-primary/20'
          : 'border-gray-200 bg-white hover:border-gray-500 '
      } ${disabled ? 'opacity-50' : ''}`}
    >
      <div
        onClick={onToggle}
        disabled={disabled}
        className="w-full text-left"
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-gray-900 truncate">
                {asset.name}
              </h3>
              <ChevronRight className="w-4 h-4 text-gray-400 flex-shrink-0" />
            </div>
            
            <p className="text-sm text-gray-500 mb-3">{asset.instrument}</p>
            
            <div className="flex items-center gap-4 text-sm">
              <div>
                <div className="text-gray-900 font-medium">{asset.ticker}</div>
                <div className="text-gray-500 text-xs">Ticker</div>
              </div>
              <div>
                <div className="text-gray-900 font-medium">{asset.exchange}</div>
                <div className="text-gray-500 text-xs">Exchange</div>
              </div>
              <div>
                <div className={`font-medium ${
                  asset.returnRate.startsWith('+') ? 'text-green-600' : 'text-red-600'
                }`}>
                  {asset.returnRate}
                </div>
                <div className="text-gray-500 text-xs">1Y Return</div>
              </div>
            </div>
          </div>

          {/* Selection Button */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              onToggle()
            }}
            disabled={disabled}
            className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
              isSelected
                ? 'bg-primary border-primary'
                : disabled
                ? 'border-gray-200 bg-gray-50'
                : 'border-gray-300 bg-white hover:border-gray-400'
            }`}
          >
            {isSelected ? (
              <Check className="w-5 h-5 text-white" strokeWidth={2} />
            ) : (
              <Plus className="w-5 h-5 text-gray-400" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
