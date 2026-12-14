import { useState, type ReactNode } from "react";
import { HighlightColor } from "@infrastructure/database/PdfAnnotation";
import HighlightIcon from "@assets/highlight.svg?react";

type HighlightButtonProps = {
    onHighlight: (color: HighlightColor) => void;
};

export const HighlightButton: React.FC<HighlightButtonProps> = ({
    onHighlight,
}) => {
    const [showColors, setShowColors] = useState(false);

    const handleHighlight = (color: HighlightColor) => {
        onHighlight(color);
        setShowColors(false);
    };

    const renderColorsMenu = () => {
        if (!showColors) return null;

        const colors: ReactNode[] = [];

        for (const color of Object.values(HighlightColor)) {
            colors.push(
                <button
                    key={color}
                    type="button"
                    title={`Highlight ${color}`}
                    aria-label={`Highlight ${color}`}
                    className={`color-option ${color}`}
                    onClick={() => handleHighlight(color)}
                />
            );
        }

        return (
            <div className="highlight-colors">
                {colors}
            </div>
        );
    };

    return (
        <div className="color-picker">
            <button
                type="button"
                title="Highlight"
                aria-label="Highlight"
                aria-expanded={showColors}
                onClick={() => setShowColors((previous) => !previous)}
            >
                <HighlightIcon />
            </button>
            {renderColorsMenu()}
        </div>
    );
};