import { useState, useEffect } from "react";
import { Search, X, ChevronDown, Plus, Check } from "lucide-react";
import { mockAPI } from "../api/mockData";
import AssetCard from "../components/AssetCard";
import FilterBottomSheet from "../components/FilterBottomSheet";
import CategoryFilter from "../components/CategoryFilter";

const MAX_SELECTIONS = 10;

export default function SelectAssetsScreen({
  onViewAssets,
  initialSelectedAssets = [],
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedInstruments, setSelectedInstruments] = useState([]);
  const [assets, setAssets] = useState([]);
  const [selectedAssets, setSelectedAssets] = useState(initialSelectedAssets);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilterSheet, setShowFilterSheet] = useState(false);
  const [showViewMore, setShowViewMore] = useState(false);

  const visibleAssetCount = showViewMore ? assets.length : 10;
  const PROGRESS_BAR_WIDTH = Math.min(
    (selectedAssets.length / MAX_SELECTIONS) * 100,
    100,
  );

  useEffect(() => {
    fetchAssets();
  }, [selectedCategory, selectedInstruments, searchQuery]);

  const fetchAssets = async () => {
    setIsLoading(true);
    try {
      const filters = {
        category: selectedCategory,
        instruments: selectedInstruments,
        search: searchQuery,
      };
      const data = await mockAPI.fetchAssets(filters);
      setAssets(data);
    } catch (error) {
      console.error("Error fetching assets:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleToggleAsset = (asset) => {
    setSelectedAssets((prev) => {
      const isSelected = prev.some((a) => a.id === asset.id);
      if (isSelected) {
        return prev.filter((a) => a.id !== asset.id);
      } else {
        if (prev.length >= MAX_SELECTIONS) {
          return prev;
        }
        return [...prev, asset];
      }
    });
  };

  const handleClearSearch = () => {
    setSearchQuery("");
  };

  const handleRemoveInstrumentFilter = (instrument) => {
    setSelectedInstruments((prev) => prev.filter((i) => i !== instrument));
  };

  const handleClearAllFilters = () => {
    setSelectedInstruments([]);
    setSelectedCategory("");
  };

  const isAssetSelected = (assetId) => {
    return selectedAssets.some((a) => a.id === assetId);
  };

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto">
      {/* Header */}
      <div className="px-4 pt-4 pb-2 safe-top mb-4">
        <h1 className="text-xl leading-6 font-medium mb-8 mt-16 text-[#262C2F] text-center">
          Create a portfolio of up to {MAX_SELECTIONS} funds
        </h1>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder="Search by name"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-[100px]
 focus:outline-none focus:ring-1 focus:ring-primary/20"
          />
          {searchQuery && (
            <button
              onClick={handleClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          )}
        </div>

        {/* Category and Instrument Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          {(selectedInstruments.length > 0 || selectedCategory.length > 0) && (
            <button
              onClick={handleClearAllFilters}
              className="flex-shrink-0 px-2 py-2 border border-gray-300 rounded-full text-sm flex items-center gap-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}

          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />

          {selectedInstruments.map((instrument) => (
            <button
              key={instrument}
              onClick={() => handleRemoveInstrumentFilter(instrument)}
              className="flex-shrink-0 px-3 py-1.5 bg-gray-900 text-white rounded-full text-sm flex items-center gap-1.5"
            >
              <X className="w-4 h-4" />
              {instrument}
            </button>
          ))}

          {selectedCategory && selectedInstruments.length === 0 && (
            <button
              onClick={() => setShowFilterSheet(true)}
              className="flex-shrink-0 px-3 py-1.5 border border-gray-300 rounded-full text-sm flex items-center gap-1"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <span className="block w-3 h-3 border-2 border-current rounded-full"></span>
              </span>
              Instrument
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Asset List */}
      <div className="flex-1 overflow-y-auto px-4 pb-24">
        <div className="text-sm text-gray-500 mb-4 mt-2">
          <span className="font-semibold text-black">Funds</span> (
          {assets.length})
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          </div>
        ) : assets.length === 0 ? (
          <div className="text-center py-12 text-gray-500">No funds found</div>
        ) : (
          <>
            <div className="space-y-3">
              {assets.slice(0, visibleAssetCount).map((asset) => (
                <AssetCard
                  key={asset.id}
                  asset={asset}
                  isSelected={isAssetSelected(asset.id)}
                  onToggle={() => handleToggleAsset(asset)}
                  disabled={
                    !isAssetSelected(asset.id) &&
                    selectedAssets.length >= MAX_SELECTIONS
                  }
                />
              ))}
            </div>

            {assets.length > 10 && !showViewMore && (
              <button
                onClick={() => setShowViewMore(true)}
                className="w-full py-3 mt-4 text-primary font-medium"
              >
                View {assets.length - 10} more ↓
              </button>
            )}
          </>
        )}
      </div>

      {/* Bottom CTA */}
      {selectedAssets.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white border-t border-gray-200 safe-bottom">
          {/* top progress bar */}
          <div className="absolute top-0 left-0 h-[3px] w-full bg-gray-200">
            <div
              className="h-full bg-green-500 transition-all duration-300"
              style={{ width: `${PROGRESS_BAR_WIDTH}%` }}
            />
          </div>
          <button
            onClick={() => onViewAssets(selectedAssets)}
            className="w-full bg-primary text-white mb-3 py-3.5 px-6 rounded-full font-medium flex items-center justify-center gap-2 active:bg-primary-dark transition-colors"
          >
            View assets
            <span className="bg-white/20 text-white px-2 py-0.5 rounded-full text-sm">
              {selectedAssets.length}
            </span>
          </button>
        </div>
      )}

      {/* Filter Bottom Sheet */}
      {showFilterSheet && (
        <FilterBottomSheet
          selectedCategory={selectedCategory}
          selectedInstruments={selectedInstruments}
          onSelectInstruments={setSelectedInstruments}
          onClose={() => setShowFilterSheet(false)}
        />
      )}
    </div>
  );
}
