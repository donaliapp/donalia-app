import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useColorScheme } from "@/components/useColorScheme";
import { TAB_BAR } from "@/constants/TabBar";
import { Platform } from "react-native";

export default function TabsLayout() {
    const colorScheme = useColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#6DBFAF",
                tabBarInactiveTintColor: isDark ? "#B3C0BE" : "#6B7775",
                tabBarStyle: {
                    backgroundColor: isDark ? "#0F1414" : "#FFFFFF",
                    borderTopWidth: 1,
                    borderTopColor: isDark ? "#232A2A" : "#E5E7E6",
                    height: Platform.OS === 'ios' ? 85 : TAB_BAR.height, // Altura con safe area en iOS
                    paddingTop: TAB_BAR.paddingTop,
                    paddingBottom: Platform.OS === 'ios' ? 25 : 8, // Safe area para iPhone
                },
                tabBarLabelStyle: {
                    fontSize: TAB_BAR.labelFontSize,
                    fontWeight: TAB_BAR.labelFontWeight,
                },
                tabBarIconStyle: {
                    marginTop: 2,
                },
                tabBarShowLabel: false,
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: "Inicio",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "home" : "home-outline"}
                            size={TAB_BAR.iconSize}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="create"
                options={{
                    title: "Publicar",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "add-circle" : "add-circle-outline"}
                            size={TAB_BAR.iconSize}
                            color={color}
                        />
                    ),
                }}
            />

            <Tabs.Screen
                name="profile"
                options={{
                    title: "Perfil",
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons
                            name={focused ? "person" : "person-outline"}
                            size={TAB_BAR.iconSize}
                            color={color}
                        />
                    ),
                }}
            />
        </Tabs>
    );
}
