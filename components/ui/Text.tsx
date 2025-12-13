import { Text as RNText, TextProps } from "react-native";

type TextVariant =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "body"
    | "body-sm"
    | "caption"
    | "button";

type Props = TextProps & {
    variant?: TextVariant;
    className?: string;
};

const variantClasses: Record<TextVariant, string> = {
    h1: "text-h1",
    h2: "text-h2",
    h3: "text-h3",
    h4: "text-h4",
    body: "text-body",
    "body-sm": "text-body-sm",
    caption: "text-caption",
    button: "text-button",
};

export function Text({
    variant = "body",
    className = "",
    ...props
}: Props) {
    return (
        <RNText
            {...props}
            className={`font-inter text-foreground ${variantClasses[variant]} ${className}`}
        />
    );
}
