import { useState } from "react";

export const Article = ({ title, author, text, date, settings, imageUrl, side, titleSide }) => {
    const [bgColor, setBgColor] = useState("#252629ff");
    const [image, setImage] = useState(imageUrl || "");
    const [sideState, setSideState] = useState(side || "center");
    const [titleSideState, setTitleSideState] = useState(titleSide || "center");

    const handleBgChange = (event) => {
        const newColor = event.target.value;
        setBgColor(newColor);
    };

    return (
        <div
            style={{
                margin: "20px",
                backgroundColor: bgColor,
                padding: "20px",
                fontFamily: settings.fontName,
                color: settings.fontColor,
                fontSize: `${settings.fontSize}px`,
                width: "20%",
                borderRadius: "10px",
                justifySelf: sideState,
            }}
        >
            <h1 style={{
                textAlign: titleSideState,
            }}>{title}</h1>
            <p
                style={{
                    fontStyle: "italic",
                    fontSize: "14px",
                    color: "gray",
                }}
            >
                By {author} on {date}
            </p>
            {image && (
                <img
                    src={image}
                    alt="Article"
                    style={{
                        maxWidth: "100%",
                        borderRadius: "10px",
                        marginBottom: "10px",
                    }}
                />
            )}
            <div>{text}</div>
            <label
                style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    justifySelf: "center",
                }}
            >
                <p>BG Color:</p>
                <input type="color" onChange={handleBgChange} />
            </label>
            <button onClick={() => setImage(prompt("Enter image URL:"))} style={{
                marginTop: "10px",
                backgroundColor: "black",
                color: settings.fontColor || "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                fontFamily: settings.fontName,
                fontSize: `${settings.fontSize}px`,
                backgroundColor: "rgba(255, 255, 255, 0.15)"
            }}>
                {image ? "Change Image" : "Add Image"}
            </button>
        </div>
    );
};
