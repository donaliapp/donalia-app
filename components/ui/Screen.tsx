import { ReactNode } from "react";
import { View, ScrollView, ViewProps } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Header } from "@/components/ui/Header";

type Props = ViewProps & {
    children: ReactNode;
    scroll?: boolean;
    showHeader?: boolean;
};

export function Screen({
    children,
    scroll = false,
    showHeader = true,
    className = "",
    ...props
}: Props) {
    if (scroll) {
        return (
            <SafeAreaView edges={["top"]} className="flex-1 bg-background dark:bg-dark-background">
                {showHeader && <Header />}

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
        <SafeAreaView edges={["top"]} className="flex-1 bg-background dark:bg-dark-background">
            {showHeader && <Header />}

            <View
                {...props}
                className={`flex-1 px-screen ${className}`}
            >
                {children}
            </View>
        </SafeAreaView>
    );
}
