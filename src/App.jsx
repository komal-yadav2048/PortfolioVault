import { useState } from "react";
import SelectAssetsScreen from "./screens/SelectAssetsScreen";
import AllocationScreen from "./screens/AllocationScreen";

function App() {
  const [currentScreen, setCurrentScreen] = useState("select"); // 'select' or 'allocation'
  const [selectedAssets, setSelectedAssets] = useState([]);

  const handleViewAssets = (assets) => {
    setSelectedAssets(assets);
    setCurrentScreen("allocation");
  };

  const handleBack = () => {
    setCurrentScreen("select");
  };

  const handleContinue = () => {
    console.log("Continue with allocation:", selectedAssets);
    alert("Portfolio allocation submitted!");
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {currentScreen === "select" ? (
        <SelectAssetsScreen
          onViewAssets={handleViewAssets}
          initialSelectedAssets={selectedAssets}
        />
      ) : (
        <AllocationScreen
          selectedAssets={selectedAssets}
          onBack={handleBack}
          onContinue={handleContinue}
          onUpdateAssets={setSelectedAssets}
        />
      )}
    </div>
  );
}

export default App;
