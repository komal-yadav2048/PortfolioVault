import { useState, useEffect } from "react";
import { X, ArrowLeft, Trash2, Plus } from "lucide-react";

export default function AllocationScreen({
  selectedAssets,
  onBack,
  onContinue,
  onUpdateAssets,
}) {
  const [allocations, setAllocations] = useState({});
  const [minInvestment, setMinInvestment] = useState(5000);

  useEffect(() => {
    if (!selectedAssets.length) return;
    const initialAllocations = {};
    const equalPercentage = (100 / selectedAssets.length).toFixed(2);
    selectedAssets.forEach((asset, index) => {
      if (index === selectedAssets.length - 1) {
        const used = equalPercentage * (selectedAssets.length - 1);

        initialAllocations[asset.id] = Number((100 - used).toFixed(2)).toFixed(
          2,
        );
      } else {
        initialAllocations[asset.id] = equalPercentage;
      }
    });

    setAllocations(initialAllocations);
  }, [selectedAssets]);

  const totalAllocation = Object.values(allocations).reduce(
    (sum, val) => sum + (parseFloat(val) || 0),
    0,
  );

  const handleAllocationChange = (assetId, value) => {
    // Allow empty string or valid numbers
    if (value === "" || (!isNaN(value) && parseFloat(value) >= 0)) {
      setAllocations((prev) => ({
        ...prev,
        [assetId]: value,
      }));
    }
  };

  const handleRemoveAsset = (assetId) => {
    const updatedAssets = selectedAssets.filter((a) => a.id !== assetId);
    onUpdateAssets(updatedAssets);

    // Recalculate allocations
    const newAllocations = { ...allocations };
    delete newAllocations[assetId];
    setAllocations(newAllocations);
  };

  const handleAddFund = () => {
    onBack();
  };

  const canContinue =
    Math.abs(totalAllocation - 100) < 0.01 && selectedAssets.length > 0;

  return (
    <div className="min-h-screen bg-white flex flex-col max-w-md mx-auto p-6">
      {/* Header */}
      <div className="pt-4 pb-4 border-b border-gray-200 safe-top">
        <div className="flex flex-col items-left gap-3 mb-4">
          <button onClick={onBack} className="p-1">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-medium ">Your allocation</h1>
        </div>
      </div>

      {/* Allocation List */}
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="space-y-4 mb-6">
          {selectedAssets.map((asset) => (
            <div
              key={asset.id}
              className="flex items-start gap-3 pb-4 border-b border-gray-100"
            >
              <div className="flex-1">
                <h3 className="font-medium text-gray-900 mb-1">{asset.name}</h3>
                <p className="text-sm text-gray-500">{asset.instrument}</p>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative">
                  <input
                    type="text"
                    inputMode="decimal"
                    value={allocations[asset.id] ?? ""}
                    onChange={(e) =>
                      handleAllocationChange(
                        asset.id,
                        e.target.value.replace(/[^0-9.]/g, ""),
                      )
                    }
                    className="w-24 px-2 py-2 border border-gray-300 rounded-lg text-center focus:outline-none focus:ring-1 focus:ring-primary/20"
                    placeholder="0.00"
                  />
                  <span className="ml-1">%</span>
                </div>

                <button
                  onClick={() => handleRemoveAsset(asset.id)}
                  className="p-2 text-gray-400 hover:text-gray-600"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="flex items-center justify-between py-4 mb-6">
          <span className="text-gray-600">Total %</span>
          <span
            className={`text-lg font-semibold ${
              Math.abs(totalAllocation - 100) < 0.01
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {totalAllocation.toFixed(2)}%
          </span>
        </div>

        {/* Minimum Investment */}
        <div className="bg-gray-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-600">
              Minimum investment required
            </span>
            <span className="text-lg font-semibold text-primary">
              ${minInvestment.toFixed(2)}
            </span>
          </div>
        </div>

        {/* Add Fund Button */}
        <button
          onClick={handleAddFund}
          className="flex items-center gap-2 text-primary font-medium py-2"
        >
          <Plus className="w-5 h-5" />
          Add fund
        </button>
      </div>

      {/* Bottom CTA */}
      <div className="p-4 border-t border-gray-200 safe-bottom">
        <button
          onClick={onContinue}
          disabled={!canContinue}
          className={`w-full py-3.5 px-6 rounded-full font-medium transition-all ${
            canContinue
              ? "bg-primary text-white active:bg-primary-dark"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
