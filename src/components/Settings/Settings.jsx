import { useState } from "react";

export const Settings = ({ onSettingsChange }) => {
    const [fontName, setFontName] = useState("Arial");
    const [fontColor, setFontColor] = useState("#fff");
    const [fontSize, setFontSize] = useState(14);

    const handleSettingsChange = () => {
        onSettingsChange({ fontName, fontColor, fontSize });
    };

    return (
        <div
            style={{
                margin: "100px auto 0",
                padding: "20px",
                width: "20%",
                backgroundColor: "#f0f0f0",
                color: "#333",
                borderRadius: "15px",
                fontWeight: "bold",
        
            }}
        >
            <h2>Settings</h2>
            <form
                style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "20px",
                    alignItems: "start",
                }}
            >
                <label style={{ display: "flex", gap: "10px" }}>
                    Font Name:
                    <input
                        type="text"
                        value={fontName}
                        onChange={(e) => setFontName(e.target.value)}
                    />
                </label>
                <label style={{ display: "flex", gap: "10px" }}>
                    Font Color:
                    <input
                        type="color"
                        value={fontColor}
                        onChange={(e) => setFontColor(e.target.value)}
                    />
                </label>
                <label style={{ display: "flex", gap: "10px" }}>
                    Font Size:
                    <input
                        type="number"
                        value={fontSize}
                        onChange={(e) => setFontSize(e.target.value)}
                    />
                </label>
                <button type="button" onClick={handleSettingsChange} style={{
                    backgroundColor: "black",
                    color: "white",
                    padding: "10px 20px",
                    borderRadius: "5px",
                    cursor: "pointer",
                }}>
                    Apply Settings
                </button>
            </form>
        </div>
    );
};
