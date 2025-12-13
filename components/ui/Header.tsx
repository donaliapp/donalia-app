import { View } from "react-native";
import { Text } from "@/components/ui/Text";


type Props = {
    onLoginPress?: () => void;
};

export function Header({ onLoginPress }: Props) {
    return (
        <View className="h-14 items-center justify-center border-b border-border-soft bg-background">
            <Text variant="h3">Donalia</Text>
        </View>


    );
}
