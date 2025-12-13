import { ReactNode } from "react";
import {
    View,
    ScrollView,
    ViewProps,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Props = ViewProps & {
    children: ReactNode;
    scroll?: boolean;
};

export function Screen({
    children,
    scroll = false,
    className = "",
    ...props
}: Props) {
    if (scroll) {
        return (
            <SafeAreaView className="flex-1 bg-bg-base dark:bg-dark-bg-base">
                <ScrollView
                    {...props}
                    contentContainerStyle={{ flexGrow: 1 }}
                    className={`px-screen ${className}`}
                    keyboardShouldPersistTaps="handled"
                >
                    {children}
                </ScrollView>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-bg-base dark:bg-dark-bg-base">
            <View
                {...props}
                className={`flex-1 px-screen ${className}`}
            >
                {children}
            </View>
        </SafeAreaView>
    );
}
