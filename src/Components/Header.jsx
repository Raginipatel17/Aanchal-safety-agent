
import logo from "../assets/logo.png";
import "../App.css";
import Navigation from "./Navigation";

export function Header() {
    

    return (
        <>
            <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-200 shadow-sm">

                <div className="max-w-9xl mx-auto px-4 sm:px-6 lg:px-8">

                    <div className="flex items-center justify-between h-20">

                        {/* Logo and Brand */}
                        <div className="flex items-center gap-3">

                            <img
                                src={logo}
                                alt="Aanchal Logo"
                                className="h-12 sm:h-14 w-auto object-contain"
                            />

                            <div className="hidden sm:block border-l border-gray-200 pl-3">
                                <p className="text-sm font-semibold text-gray-800">
                                    Personal Safety Assistant
                                </p>

                                <p className="text-xs text-gray-500 mt-0.5">
                                    Your safety, always within reach.
                                </p>
                            </div>

                        </div>

                        {/* Settings Button */}
                         <Navigation/> 

                           

                    </div>

                </div>

            </header>

            {/* Personal Settings Sidebar */}
           
        </>
    );
}
