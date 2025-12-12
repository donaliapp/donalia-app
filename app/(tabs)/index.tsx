import { View, Text, TouchableOpacity } from "react-native";

export default function Home() {
  return (
    <View className="bg-bg-base flex-1 items-center justify-center">
      {/* Header */}
      <Text className="text-3xl font-bold text-text-primary mb-4">
        Bienvenido a Donalia
      </Text>

      <Text className="text-text-primary mb-10 text-center">
        Donde la ayuda se comparte 🤝
      </Text>

      {/* Botón primario */}
      <TouchableOpacity className="text-interBold text-3xl bg-btn-primary px-6 py-3 rounded-xl mb-4">
        <Text className="text-white font-semibold text-lg">
          Empezar
        </Text>
      </TouchableOpacity>

      {/* Botón secundario */}
      <TouchableOpacity className="rounded-xl flex text-interBold text-3xl bg-btn-primaryLight border border-primary px-6 py-3">
        <Text className="text-primaryDark font-semibold text-lg">
          Más información
        </Text>
      </TouchableOpacity>
      <Text className="font-inter text-xl">Texto con Inter</Text>
      <Text className="font-bold text-xl">Texto sin Inter</Text>

    </View>
  );
}
