import { Settings } from "lucide-react"
import { Waypoints } from "lucide-react"
import { useState } from "react";
import PersonalSetting from "../pages/PersonalSetting";
export default function Navigation() {
  const [slider, setSlider] = useState(false);
  return (
    <div className="flex gap-5">
       <button type="button"
                            className="flex items-center gap-2
                                       px-3 sm:px-4 py-2.5
                                       rounded-xl border border-gray-200
                                       bg-white text-gray-700
                                       hover:bg-gray-50 hover:border-gray-300
                                       transition-all duration-200
                                       focus:outline-none focus:ring-2
                                       focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                        >

          <Waypoints size={19}
         strokeWidth={0.8}/>
         <span className="hidden sm:inline text-sm font-medium">
                               Guide 
                            </span>
          </button>
       <button
                            type="button"
                            onClick={() => setSlider(!slider)}
                            aria-label="Open personal settings"
                            aria-expanded={slider}
                            title="Personal Settings"
                            className="flex items-center gap-2
                                       px-3 sm:px-4 py-2.5
                                       rounded-xl border border-gray-200
                                       bg-white text-gray-700
                                       hover:bg-gray-50 hover:border-gray-300
                                       transition-all duration-200
                                       focus:outline-none focus:ring-2
                                       focus:ring-blue-500 focus:ring-offset-2 cursor-pointer"
                        >


        <Settings
           size={19}
         strokeWidth={0.8}
          />
           <span className="hidden sm:inline text-sm font-medium">
                                Settings
                            </span>

                        </button>
 <PersonalSetting
                className={slider ? "sidebar-slider" : "sidebar-hidden"}
                closeSidebar={() => setSlider(false)}
            />

    </div>
  )
}
