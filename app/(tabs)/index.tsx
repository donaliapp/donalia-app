import { View, TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/Text";
export default function Home() {
  return (
    <View className="bg-bg-base flex-1 items-center justify-center p-card py-screen">
      {/* Header */}
      <Text className="text-h1 font-bold text-text-primary mb-4">
        Bienvenido a Donalia
      </Text>

      <Text className="text-text-primary mb-10 text-center">
        Donde la ayuda se comparte 🤝
      </Text>

      {/* Botón primario */}
      <TouchableOpacity className="text-interBold text-h2 bg-btn-primary px-6 py-3 rounded-md mb-4">
        <Text className="text-white font-semibold text-lg">
          Empezar
        </Text>
      </TouchableOpacity>
      <View className="bg-surface rounded-lg shadow-sm" />
      {/* Botón secundario */}
      <TouchableOpacity className="rounded-md shadow-md flex text-interBold text-h2 bg-btn-primaryLight border border-primary px-6 py-3">
        <Text className="text-primaryDark font-inter text-lg">
          Más información
        </Text>
      </TouchableOpacity>
    </View>
  );
}
