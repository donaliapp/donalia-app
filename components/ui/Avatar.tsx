import { View, Image } from "react-native";
import { Text } from "./Text";

type AvatarSize = "sm" | "md" | "lg";

type Props = {
    uri?: string;
    name?: string;
    size?: AvatarSize;
};

const sizes = {
    sm: 32,
    md: 40,
    lg: 56,
};

const textVariantBySize = {
    sm: "caption",
    md: "body",
    lg: "h4",
} as const;

export function Avatar({
    uri,
    name,
    size = "md",
}: Props) {
    const dimension = sizes[size];

    return (
        <View
            className="bg-gray200 dark:bg-dark-gray200 items-center justify-center overflow-hidden"
            style={{
                width: dimension,
                height: dimension,
                borderRadius: dimension / 2,
            }}
        >
            {uri ? (
                <Image
                    source={{ uri }}
                    style={{ width: dimension, height: dimension }}
                />
            ) : (
                <Text
                    variant={textVariantBySize[size]}
                    className="text-primary dark:text-dark-primary"
                >
                    {name?.charAt(0).toUpperCase() ?? "?"}
                </Text>
            )}
        </View>
    );
}
