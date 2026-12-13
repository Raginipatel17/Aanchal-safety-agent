
import { useState } from "react";
import PersonalSetting from "../pages/PersonalSetting";
import QuickGuide from "../pages/QuickGuide";
import { Info, UserCog } from "lucide-react";

export default function Navigation() {
    const [slider, setSlider] = useState(false);
    const [showQuickGuide, setShowQuickGuide] = useState(false);

    return (
        <div className="flex gap-5">

            {/* Quick Doc Button */}
            <button
                type="button"
                aria-label="Quick help"
                aria-expanded={showQuickGuide}
                title="Quick Help Guide"
                onClick={() => setShowQuickGuide(true)}
                className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-gray-500 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
                <Info />
                <span className="hidden sm:inline text-sm font-medium">
                    Quick Doc
                </span>
            </button>

            {/* Quick Guide Page */}
            {showQuickGuide && (
                <div className="fixed inset-0 z-[100] overflow-y-auto bg-white">
                    <QuickGuide
                        onBack={() => setShowQuickGuide(false)}
                    />
                </div>
            )}

            {/* Settings Button */}
            <button
                type="button"
                onClick={() => setSlider(!slider)}
                aria-label="Open personal settings"
                aria-expanded={slider}
                title="Personal Settings"
                className="flex items-center gap-2 px-3 sm:px-4 py-2.5 rounded-xl border border-gray-500 bg-white text-gray-700 hover:bg-gray-50 cursor-pointer"
            >
                <UserCog />
                <span className="hidden sm:inline text-sm font-medium">
                    Settings
                </span>
            </button>

            {/* Settings Sidebar */}
            <PersonalSetting
                className={slider ? "sidebar-slider" : "sidebar-hidden"}
                closeSidebar={() => setSlider(false)}
            />

        </div>
    );
}
