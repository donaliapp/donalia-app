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

export function Text({
    variant = "body",
    className = "",
    ...props
}: Props) {
    return (
        <RNText
            {...props}
            className={`font-inter text-${variant} ${className}`}
        />
    );
}
