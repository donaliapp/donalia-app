import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

export default function TabOneScreen() {
  return (
    <ScrollView className="flex-1 bg-gray-100">
      <View className="flex-1 items-center justify-center p-8">

        {/* Título principal */}
        <Text className="text-4xl font-bold text-gray-900 mb-2 text-center">
          ¡NativeWind v2 Funciona! 🎉
        </Text>

        <Text className="text-lg text-gray-600 mb-8 text-center">
          Tailwind CSS está configurado correctamente
        </Text>

        {/* Botón azul */}
        <TouchableOpacity className="bg-blue-500 px-8 py-4 rounded-xl mb-4">
          <Text className="text-white font-bold text-lg">
            Botón Azul con Tailwind
          </Text>
        </TouchableOpacity>

        {/* Botón verde */}
        <View className="bg-green-500 px-10 py-5 rounded-full mb-6">
          <Text className="text-white font-bold text-xl">
            Botón Verde ✨
          </Text>
        </View>

        {/* Cards de ejemplo */}
        <View className="w-full px-4">
          <View className="bg-white p-6 rounded-2xl mb-4">
            <Text className="text-xl font-semibold text-gray-900 mb-2">
              Card Blanco
            </Text>
            <Text className="text-gray-600">
              Este card usa clases de Tailwind CSS
            </Text>
          </View>

          <View className="bg-purple-500 p-6 rounded-2xl mb-4">
            <Text className="text-xl font-bold text-white mb-2">
              Card Morado 💜
            </Text>
            <Text className="text-purple-100">
              Si ves este card morado, ¡Tailwind funciona!
            </Text>
          </View>

          <View className="bg-orange-500 p-6 rounded-2xl mb-4">
            <Text className="text-xl font-bold text-white mb-2">
              Card Naranja 🧡
            </Text>
            <Text className="text-orange-100">
              Bordes redondeados, padding y colores aplicados
            </Text>
          </View>

          <View className="bg-pink-500 p-6 rounded-2xl mb-4">
            <Text className="text-xl font-bold text-white mb-2">
              Card Rosa 💖
            </Text>
            <Text className="text-pink-100">
              NativeWind v2 es más estable que v4
            </Text>
          </View>
        </View>

        {/* Separador */}
        <View className="w-full h-px bg-gray-300 my-8" />

        {/* Información */}
        <View className="bg-blue-50 p-4 rounded-lg mx-4">
          <Text className="text-sm text-blue-800 text-center font-semibold">
            ✅ Si ves todos estos colores, Tailwind está funcionando perfectamente
          </Text>
        </View>

      </View>
    </ScrollView>
  );
}
