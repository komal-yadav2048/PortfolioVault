import { X, Plus, Check } from 'lucide-react'
import { ASSET_FILTER_HIERARCHY } from '../api/mockData'

export default function FilterBottomSheet({
  selectedCategory,
  selectedInstruments,
  onSelectInstruments,
  onClose,
}) {
  const availableInstruments = ASSET_FILTER_HIERARCHY[selectedCategory]?.instrument || []

  const handleToggleInstrument = (instrument) => {
    onSelectInstruments(prev => {
      if (prev.includes(instrument)) {
        return prev.filter(i => i !== instrument)
      } else {
        return [...prev, instrument]
      }
    })
  }

  const handleClearAll = () => {
    onSelectInstruments([])
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/40 z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white rounded-t-3xl z-50 animate-in slide-in-from-bottom duration-300">
        <div className="p-4">
          {/* Handle Bar */}
          <div className="w-10 h-1 bg-gray-300 rounded-full mx-auto mb-4" />

          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 flex items-center justify-center">
                <div className="w-4 h-4 border-2 border-current rounded-sm"></div>
              </div>
              <h2 className="text-lg font-semibold">Instrument</h2>
            </div>
            
            <div className="flex items-center gap-2">
              {selectedInstruments.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Clear all
                </button>
              )}
              <button onClick={onClose} className="p-1">
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Instrument Options */}
          <div className="flex flex-wrap gap-3 pb-6">
  {availableInstruments.map((instrument) => {
    const isSelected = selectedInstruments.includes(instrument)

    return (
      <button
        key={instrument}
        onClick={() => handleToggleInstrument(instrument)}
        className={`flex items-center justify-between px-4 py-3 rounded-xl border-2 transition-all min-w-[100px] gap-2 ${
          isSelected
            ? 'border-primary bg-accent-light'
            : 'border-gray-200 hover:border-gray-300'
        }`}
      >
        <span className="font-medium truncate">{instrument}</span>

        <div
          className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
            isSelected ? 'bg-primary' : 'bg-gray-200'
          }`}
        >
          <Plus
            className={`w-4 h-4 text-white transition-all ${
              isSelected ? 'rotate-45' : 'text-gray-400 rotate-0'
            }`}
          />
        </div>
      </button>
    )
  })}
</div>

        </div>
      </div>
    </>
  )
}
