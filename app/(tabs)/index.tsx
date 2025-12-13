import { Screen } from "@/components/ui/Screen";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Avatar";
import { PostCard } from "@/components/ui/PostCard";
import { View } from "react-native";

export default function Index() {
  return (
    <Screen className="gap-section">

      <Card className="p-card gap-stack">
        <Text variant="h2">Entrar</Text>
        <Input label="Email" />
        <View className="w-full">
          <Button title="Entrar" />
        </View>
      </Card>

      <View className="items-center">
        <Avatar name="Donalia" size="lg" />
      </View>

      <PostCard
        title="Titulo"
        description="Descripcion"
        category="PRODUCT"
        author={{ name: "Donalia" }}
        rewardAmount={10}
      />

    </Screen>
  );
}
