import React, { useState } from "react";
import zxcvbn from "zxcvbn";

const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

export default function PasswordStrength() {
    const [password, setPassword] = useState("");
    const result = zxcvbn(password);
    const strength = result.score;
    const feedback = result.feedback.suggestions ?? [];

    return (
        <div className="flex flex-col items-center gap-4 w-full max-w-md mx-auto">
            <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 rounded-lg border border-gray-700 bg-black text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />

            <div className="w-full bg-gray-800 h-2 rounded-lg">
                <div
                    className={`h-2 rounded-lg ${
                        strength === 0
                            ? "bg-red-600 w-1/5"
                            : strength === 1
                                ? "bg-orange-500 w-2/5"
                                : strength === 2
                                    ? "bg-yellow-500 w-3/5"
                                    : strength === 3
                                        ? "bg-blue-500 w-4/5"
                                        : "bg-green-600 w-full"
                    }`}
                />
            </div>

            <p className="text-white font-semibold">{strengthLabels[strength]}</p>

            {feedback.length > 0 && (
                <ul className="text-sm text-gray-300 list-disc pl-5">
                    {feedback.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                    ))}
                </ul>
            )}
        </div>
    );
}
