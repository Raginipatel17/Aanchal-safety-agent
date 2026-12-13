import { useState, useEffect } from 'react';

export default function Trustedcontacts() {
    const [shareLink, setShareLink] = useState("");
const [shareFor, setShareFor] = useState("");
const [locationError, setLocationError] = useState("");
    // Read contacts when the component initializes
    const [contacts, setContacts] = useState(() => {

        try {
            const savedData = localStorage.getItem('aanchalPreferences');

            if (!savedData) return [];

            const preferences = JSON.parse(savedData);

            return Array.isArray(preferences.contacts)
                ? preferences.contacts
                : [];

        } catch (error) {
            console.error('Unable to read saved contacts:', error);
            return [];
        }

    });
    const emergencyHelpline = {
    name: "Emergency Helpline",
    relationship: "India Emergency Number",
    phone: "112",
    isEmergencyHelpline: true
    };

    const allContacts = [emergencyHelpline, ...contacts];

    // Listen for changes when PersonalSetting saves new contacts
    useEffect(() => {

        const updateContacts = () => {

            try {
                const savedData = localStorage.getItem('aanchalPreferences');

                if (!savedData) {
                    setContacts([]);
                    return;
                }

                const preferences = JSON.parse(savedData);

                setContacts(
                    Array.isArray(preferences.contacts)
                        ? preferences.contacts
                        : []
                );

            } catch (error) {
                console.error(error);
                setContacts([]);
            }
        };

        window.addEventListener(
            'aanchalPreferencesUpdated',
            updateContacts
        );

        return () => {
            window.removeEventListener(
                'aanchalPreferencesUpdated',
                updateContacts
            );
        };

    }, []);

    const shareLocation = (contact, index) => {

    setShareLink("");
    setShareFor(null);
    setLocationError("");

    // Get the contact's phone number
    const rawPhone = String(
        contact.phone || contact.phonenumber || ""
    );

    let phone = rawPhone.replace(/\D/g, "");

    // Add India's country code if it is a 10-digit number
    if (phone.length === 10) {
        phone = "91" + phone;
    }

    if (phone.length < 8 || phone.length > 15) {
        setLocationError("Please check the contact's phone number.");
        return;
    }

    if (!navigator.geolocation) {
        setLocationError("Location is not supported by your browser.");
        return;
    }

    navigator.geolocation.getCurrentPosition(

        (position) => {

            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;

            const mapLink =
                `https://www.google.com/maps?q=${latitude},${longitude}`;

            const message =
                `Emergency! I need help. Please check my current location: ${mapLink}`;

            const whatsappURL =
                `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

            setShareLink(whatsappURL);
            setShareFor(index);
        },

        (error) => {
            console.error("Location error:", error);
            console.error("Location error:", locationError);

            setLocationError(
                "Unable to get your location. Please allow location access."
            );
        },

        {
            enableHighAccuracy: true,
            timeout: 15000,
            maximumAge: 0
        }
    );
};

    return (
        
<div className="w-full p-6 md:p-8 bg-gray-50 min-h-full">

    {/* Section Header */}
    <div className="flex flex-col sm:flex-row sm:items-center
                    sm:justify-between gap-4 mb-8">

        <div>
            <h2 className="text-2xl font-bold text-gray-900">
                Trusted Contacts
            </h2>

            <p className="text-sm text-gray-500 mt-1">
                People you can reach out to during an emergency.
            </p>
        </div>

        <div className="inline-flex items-center gap-2 px-4 py-2
                        bg-white border border-gray-200 rounded-full
                        text-sm text-gray-600 w-fit">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            1 Emergency Helpline • {contacts.length} Saved Contacts
        </div>

    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

    {allContacts.map((contact, index) => {

        const phone = contact.phone || contact.phonenumber || "";
        const initials = contact.name
            ? contact.name.trim().charAt(0).toUpperCase()
            : "?";

        return (
            <div
                key={contact.isEmergencyHelpline ? "emergency-112" : index}
                className="bg-white border border-gray-200 rounded-2xl
                           p-5 shadow-sm hover:shadow-md
                           hover:border-gray-300 transition-all duration-200"
            >
                <div className="flex items-center gap-4">

                    <div className="w-12 h-12 shrink-0 rounded-xl
                                    bg-blue-50 text-blue-700 flex
                                    items-center justify-center
                                    text-xl font-bold">
                        {initials}
                    </div>

                    <div className="min-w-0 flex-1">
                        <h3 className="text-base font-semibold text-gray-900">
                            {contact.name}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                            {contact.relationship || "Trusted Contact"}
                        </p>
                    </div>

                    <span className="text-xs font-medium text-green-700
                                     bg-green-50 border border-green-100
                                     px-2.5 py-1 rounded-full">
                        {contact.isEmergencyHelpline ? "Emergency" : "Trusted"}
                    </span>

                </div>

                <div className="mt-5 pt-4 border-t border-gray-100">
                    <p className="text-xs font-medium uppercase tracking-wide
                                  text-gray-400 mb-1">
                        Phone number
                    </p>

                    <p className="text-sm font-medium text-gray-800">
                        {phone}
                    </p>
                </div>

                <div className={`grid ${contact.isEmergencyHelpline ? "grid-cols-1" : "grid-cols-2"} gap-3 mt-5`}>

                    <a
                        href={`tel:${phone}`}
                        className="flex items-center justify-center gap-2
                                   px-3 py-3 rounded-xl bg-gray-900
                                   text-white text-sm font-semibold
                                   hover:bg-gray-800"
                    >
                        Call
                    </a>

                    {!contact.isEmergencyHelpline && (
                        <button
                            type="button"
                            disabled={!phone}
                            onClick={() => shareLocation(contact, index)}
                            className="flex items-center justify-center gap-2
                                       px-3 py-3 rounded-xl bg-green-600
                                       text-white text-sm font-semibold
                                       hover:bg-green-700 disabled:bg-gray-200"
                        >
                            Share Location
                        </button>
                    )}

                </div>

                {shareLink && shareFor === index && (
                    <a
                        href={shareLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center gap-2
                                   mt-3 w-full py-3 rounded-xl
                                   border border-green-200 bg-green-50
                                   text-green-800 text-sm font-semibold"
                    >
                        Open WhatsApp and Send ↗
                    </a>
                )}

            </div>
        );
    })}

</div>


</div>

    );
}