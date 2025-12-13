import { Pressable, PressableProps } from "react-native";
import { Text } from "./Text";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "full" | "inline";

type Props = PressableProps & {
    title: string;
    variant?: ButtonVariant;
    size?: ButtonSize;
};

export function Button({
    title,
    variant = "primary",
    size = "full",
    ...props
}: Props) {
    const base =
        "h-12 rounded-md flex-row items-center justify-center px-button";

    const sizeStyles = {
        full: "w-full",
        inline: "self-start",
    };

    const variantStyles = {
        primary:
            "bg-primary dark:bg-dark-primary active:bg-primary-active dark:active:bg-dark-primary-active",
        secondary:
            "bg-surface dark:bg-dark-surface border border-border dark:border-dark-border",
    };

    const textStyles = {
        primary: "text-white",
        secondary: "text-primary dark:text-dark-primary",
    };

    return (
        <Pressable
            {...props}
            className={`${base} ${sizeStyles[size]} ${variantStyles[variant]}`}
        >
            <Text variant="button" className={textStyles[variant]}>
                {title}
            </Text>
        </Pressable>
    );
}
