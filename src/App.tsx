import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import MainSite from "./components/MainSite";
import AffiliateProgram from "./components/AffiliateProgram";
import AdminDashboard from "./components/AdminDashboard";
import { AuthProvider } from "./context/AuthContext";
import { DataProvider } from "./context/DataContext";

function App() {
  const [currentSite, setCurrentSite] = useState<
    "main" | "affiliate" | "admin"
  >("main");

  return (
    <AuthProvider>
      <DataProvider>
        <div className="min-h-screen bg-gray-50">
          {/* Enhanced Site Switcher */}
          <div className="fixed top-4 right-4 z-50 bg-white rounded-xl shadow-xl p-3 border border-gray-200 backdrop-blur-sm bg-white/95">
            <div className="text-xs font-medium text-gray-700 mb-3 text-center">
              Navigation
            </div>
            <div className="flex flex-col gap-2">
              <button
                onClick={() => setCurrentSite("main")}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 ${
                  currentSite === "main"
                    ? "bg-orange-500 text-white shadow-md transform scale-105"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                }`}
              >
                🏪 Main Store
              </button>
              <button
                onClick={() => setCurrentSite("affiliate")}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 ${
                  currentSite === "affiliate"
                    ? "bg-green-500 text-white shadow-md transform scale-105"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                }`}
              >
                💰 Affiliate Hub
              </button>
              <button
                onClick={() => setCurrentSite("admin")}
                className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 ${
                  currentSite === "admin"
                    ? "bg-blue-500 text-white shadow-md transform scale-105"
                    : "bg-gray-50 text-gray-700 hover:bg-gray-100 hover:shadow-sm"
                }`}
              >
                ⚙️ Admin Panel
              </button>
            </div>
          </div>

          {/* Render Current Site */}
          {currentSite === "main" && <MainSite />}
          {currentSite === "affiliate" && <AffiliateProgram />}
          {currentSite === "admin" && <AdminDashboard />}
        </div>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;
