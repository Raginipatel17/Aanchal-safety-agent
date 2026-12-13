
import {
  Mic,
  MapPin,
  ShieldAlert,
  Navigation,
UserCog,
  Phone,
  Languages,
  ArrowLeft,
  Volume2,
  Info
} from "lucide-react";

function QuickGuide({ onBack }) {

  const voiceCommands = [
    {
      category: "Location",
      icon: <MapPin size={22} />,
      color: "blue",
      commands: [
        {
          say: "Where am I?",
          action: "Aanchal finds your current GPS location and shows it on the map."
        },
        {
          say: "Show my location.",
          action: "Aanchal moves the map to your current position."
        },
        {
          say: "Find nearby safe places. This is a future feature that we would like to implement",
          action: "Aanchal searches for nearby police stations, hospitals, pharmacies and petrol pumps."
        }
      ]
    },
    {
      category: "Journey Tracking",
      icon: <Navigation size={22} />,
      color: "green",
      commands: [
        {
          say: "Start my journey.",
          action: "Aanchal starts tracking your live location and draws your journey on the map."
        },
        {
          say: "Stop my journey.",
          action: "Aanchal stops live location tracking."
        }
      ]
    },
    {
      category: "Emergency Assistance",
      icon: <ShieldAlert size={22} />,
      color: "red",
      commands: [
        {
          say: "I need help.",
          action: "Aanchal provides safety guidance and helps you access emergency options."
        },
        {
          say: "Find the nearest police station.  This is a future feature that we would like to implement",
          action: "Aanchal searches for nearby police stations."
        },
        {
          say: "Find the nearest hospital. This is a future feature that we would like to implement",
          action: "Aanchal searches for nearby hospitals."
        }
      ]
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Open the microphone",
      description: "Tap the microphone button in Aanchal to start speaking."
    },
    {
      number: "02",
      title: "Speak naturally",
      description: "Say a command in English, Hindi or Hinglish."
    },
    {
      number: "03",
      title: "Listen to Aanchal",
      description: "Aanchal processes your request and responds with voice and on-screen information."
    },
    {
      number: "04",
      title: "Follow the instructions",
      description: "Check the map and available information before deciding what to do."
    }
  ];

  const safetyTips = [
    "Allow location permission when using location features.",
    "Keep your phone's location service turned on.",
    "Use the microphone in a quiet environment when possible.",
    "Check that your location on the map is correct.",
    "Nearby search results are not guaranteed to be open or safe.",
    "Aanchal is an assistance tool, not a replacement for emergency services."
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-gray-900">

      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-700 text-white px-6 py-10">
        <div className="max-w-5xl mx-auto">

          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-blue-100 hover:text-white mb-7"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/15 p-3 rounded-xl">
              <ShieldAlert size={30} />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Quick Help Guide</h1>
              <p className="text-blue-100 text-sm">
                Learn how to communicate with Aanchal.
              </p>
            </div>
          </div>

          <p className="text-blue-50 max-w-2xl leading-relaxed">
            Aanchal is your voice-first journey safety companion.
            Simply speak a command and Aanchal will help you access
            location information, journey tracking and safety assistance.
          </p>

        </div>
      </div>

      <main className="max-w-5xl mx-auto px-5 py-9 space-y-10">

        {/* How to use */}
        <section>
          <div className="flex items-center gap-3 mb-5">
            <Mic className="text-blue-600" size={25} />
            <div>
              <h2 className="text-xl font-bold">How to talk to Aanchal</h2>
              <p className="text-sm text-gray-500">
                Follow these four simple steps.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {steps.map((step) => (
              <div
                key={step.number}
                className="bg-white border border-gray-200 rounded-2xl p-5"
              >
                <span className="text-blue-600 font-bold text-sm">
                  {step.number}
                </span>
                <h3 className="font-semibold mt-3 mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Voice commands */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold">Voice Commands</h2>
            <p className="text-sm text-gray-500 mt-1">
              Here are some things you can say to Aanchal.
            </p>
          </div>

          <div className="space-y-5">
            {voiceCommands.map((group) => (
              <div
                key={group.category}
                className="bg-white border border-gray-200 rounded-2xl overflow-hidden"
              >
                <div className="flex items-center gap-3 p-5 border-b border-gray-100">
                  <div className={`p-2 rounded-xl bg-${group.color}-50 text-${group.color}-600`}>
                    {group.icon}
                  </div>
                  <h3 className="font-bold">{group.category}</h3>
                </div>

                <div className="divide-y divide-gray-100">
                  {group.commands.map((command) => (
                    <div
                      key={command.say}
                      className="p-5"
                    >
                      <div className="flex items-start gap-3">
                        <Volume2
                          size={19}
                          className="text-blue-600 mt-1 shrink-0"
                        />
                        <div>
                          <p className="font-semibold text-gray-900">
                            "{command.say}"
                          </p>
                          <p className="text-sm text-gray-500 mt-1 leading-relaxed">
                            {command.action}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Language support */}
        <section className="bg-indigo-50 border border-indigo-100 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Languages className="text-indigo-700" size={25} />
            <h2 className="font-bold text-lg">Speak in your language</h2>
          </div>

          <p className="text-sm text-gray-700 leading-relaxed">
            You can communicate with Aanchal in English, Hindi or Hinglish,
            depending on the language configured in your voice assistant.
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {["Where am I?", "Main kahan hoon?", "Mujhe help chahiye", "Meri journey shuru karo"].map((phrase) => (
              <span
                key={phrase}
                className="bg-white text-indigo-800 text-sm px-3 py-2 rounded-lg border border-indigo-100"
              >
                {phrase}
              </span>
            ))}
          </div>
        </section>

        {/* Safety tips */}
        <section>
          <div className="flex items-center gap-3 mb-4">
            <Info className="text-amber-600" size={24} />
            <h2 className="text-xl font-bold">Important Safety Tips</h2>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
            {safetyTips.map((tip) => (
              <div key={tip} className="flex items-start gap-3">
                <span className="text-green-600 font-bold">✓</span>
                <p className="text-sm text-gray-600">{tip}</p>
              </div>
            ))}
          </div>
        </section>
        
{/* Personal Settings and Trusted Contacts */}
<section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
  <div className="flex items-center gap-3 mb-4">
    <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
      <UserCog size={22} />
    </div>
    <div>
      <h2 className="text-lg font-semibold text-gray-800">
        Personal Settings & Trusted Contacts
      </h2>
      <p className="text-sm text-gray-500">
        Set up Saya according to your preferences.
      </p>
    </div>
  </div>

  <div className="space-y-4">
    <div>
      <h3 className="font-semibold text-gray-800">
        1. Add Trusted Contacts
      </h3>
      <p className="text-sm text-gray-600 mt-1">
        Add people you trust, such as family members or friends,
        through the Settings section. You can save their names,
        phone numbers and relationships.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-gray-800">
        2. Share Your Location
      </h3>
      <p className="text-sm text-gray-600 mt-1">
        You can share your location with your trusted contacts
        so they can know where you are. You can manage your
        location-sharing preference in Settings.
      </p>
    </div>

    <div>
      <h3 className="font-semibold text-gray-800">
        3. Contact Them by Voice
      </h3>
      <p className="text-sm text-gray-600 mt-1">
        You can refer to a trusted contact by their name,
        relationship or phone number.
      </p>
      <div className="bg-gray-50 rounded-xl p-3 mt-2 space-y-2">
        <p className="text-sm text-gray-700">"Call Mom."</p>
        <p className="text-sm text-gray-700">"Call my brother."</p>
        <p className="text-sm text-gray-700">"Call 9876543210."</p>
      </div>
    </div>

    <div>
      <h3 className="font-semibold text-gray-800">
        4. Set Your Preferences
      </h3>
      <p className="text-sm text-gray-600 mt-1">
        Choose your preferred language and personalize Saya's
        settings to make your experience more comfortable.
      </p>
    </div>
  </div>
</section>

{/* Activation Phrase */}
<section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
  <div className="flex items-center gap-3 mb-3">
    <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
      <Mic size={22} />
    </div>
    <h2 className="text-lg font-semibold text-gray-800">
      Activation Phrase
    </h2>
  </div>

  <p className="text-sm text-gray-600">
    Set a personal activation phrase in Settings to make it
    easier to start interacting with Saya. Use your chosen
    phrase when you need assistance.
  </p>

  <div className="bg-purple-50 rounded-xl p-3 mt-3">
    <p className="text-sm font-medium text-purple-800">
      Example:
    </p>
    <p className="text-sm text-purple-700 mt-1">
      "Hey Saya, I need help."
    </p>
  </div>

  <p className="text-xs text-gray-500 mt-3">
    Note: An activation phrase only works as a hands-free trigger
    if voice wake-word detection is implemented and active.
  </p>
</section>

        
       
{/* Future Implementations */}
<section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-200">
  <div className="flex items-center gap-3 mb-4">
    <div className="p-2 rounded-xl bg-purple-50 text-purple-600">
      <Info size={22} />
    </div>
    <div>
      <h2 className="text-lg font-semibold text-gray-800">
        Future Implementations
      </h2>
      <p className="text-sm text-gray-500">
        Features planned for upcoming versions of Saya
      </p>
    </div>
  </div>

  <div className="space-y-3">
    {[
      {
        title: "Trusted Contact Alerts",
        description: "Automatically notify trusted contacts during an emergency."
      },
      {
        title: "Live Location Sharing",
        description: "Share your real-time journey location with trusted contacts."
      },
      {
        title: "Journey Deviation Detection",
        description: "Detect unexpected changes in the planned route."
      },
      {
        title: "Automatic Emergency Assistance",
        description: "Provide faster assistance when a possible emergency is detected."
      },
      {
        title: "Offline Support",
        description: "Access essential safety instructions even with limited internet connectivity."
      },
      {
        title: "More Indian Languages",
        description: "Expand voice support to more regional Indian languages."
      }
    ].map((feature, index) => (
      <div key={index} className="flex gap-3 p-3 bg-gray-50 rounded-xl">
        <span className="text-purple-600 font-semibold">
          {String(index + 1).padStart(2, "0")}
        </span>
        <div>
          <h3 className="font-medium text-gray-800">
            {feature.title}
          </h3>
          <p className="text-sm text-gray-600 mt-1">
            {feature.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</section>
{/* Emergency note */}
        <section className="bg-red-50 border border-red-200 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-3">
            <Phone className="text-red-600" size={24} />
            <h2 className="font-bold text-red-800 text-lg">
              In an Emergency
            </h2>
          </div>

          <p className="text-sm text-red-800 leading-relaxed">
            If you are in immediate danger, contact local emergency
            services or a trusted person directly. Do not wait for
            Aanchal to respond. In India, the emergency response number
            is 112.
          </p>
        </section>
        

        {/* Footer */}
        <div className="text-center py-5">
          <h3 className="text-lg font-bold text-gray-800">
            Your journey. Your voice. Your safety.
          </h3>
          <p className="text-sm text-gray-500 mt-2">
            Aanchal is here to help you stay informed during your journey.
          </p>
          <p className="text-sm text-gray-500 mt-2">
    Aanchal represents the warmth, love, and protection of a mother's embrace,
    reminding you that you are always under the shade of a mother's care.
    </p>
        </div>

      </main>
    </div>
  );
}

export default QuickGuide;
