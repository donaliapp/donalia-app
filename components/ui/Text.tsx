import { Text as RNText, TextProps } from "react-native";

type Props = TextProps & {
    className?: string;
};

export function Text({ className = "", ...props }: Props) {
    return (
        <RNText
            {...props}
            className={`font-inter ${className}`}
        />
    );
}
