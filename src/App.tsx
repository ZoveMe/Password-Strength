import React from "react";
import GlitchText from "./components/GlitchText";
import PasswordStrength from "./PasswordStrength";

export default function App() {
    return (
        <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6 space-y-8">
            <GlitchText speed={1} enableShadows enableOnHover={false} className="mb-4">
                Enter your password
            </GlitchText>

            <PasswordStrength />
        </div>
    );
}
