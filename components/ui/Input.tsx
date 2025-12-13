import { View, TextInput, TextInputProps } from "react-native";
import { Text } from "./Text";

type Props = TextInputProps & {
    label?: string;
    error?: string;
};

export function Input({
    label,
    error,
    className = "",
    ...props
}: Props) {
    const baseInput =
        "min-h-[48px] px-button rounded-md bg-surface dark:bg-dark-surface border text-body text-foreground dark:text-dark-foreground";

    const borderStyle = error
        ? "border-error"
        : "border-border dark:border-dark-border";

    return (
        <View className="w-full gap-1">
            {label && (
                <Text variant="caption" className="text-muted dark:text-dark-muted">
                    {label}
                </Text>
            )}

            <TextInput
                {...props}
                placeholderTextColor="#9AA7A4"
                className={`${baseInput} ${borderStyle} ${className}`}
            />

            {error && (
                <Text variant="caption" className="text-error">
                    {error}
                </Text>
            )}
        </View>
    );
}
