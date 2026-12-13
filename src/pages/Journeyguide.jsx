import { useRef, useState } from "react";
import JourneyMap from "../Components/JourneyMap";
import VoiceAssistant from "../Components/VoiceAssistant";
import Trustedcontacts from "../Components/TrustedContact";

function JourneyGuardian() {
  const [currentLocation, setCurrentLocation] = useState(null);
  const journeyControls = useRef(null);

  return (
    <div>
      <VoiceAssistant
        currentLocation={currentLocation}
        onStartJourney={() =>
          journeyControls.current?.startTracking()
        }
        onEndJourney={() =>
          journeyControls.current?.stopTracking()
        }
      />
  <Trustedcontacts/>
      <JourneyMap
        onLocationChange={setCurrentLocation}
        onRegisterJourneyControls={(controls) => {
          journeyControls.current = controls;
        }}
      />
    </div>
  );
}

export default JourneyGuardian;