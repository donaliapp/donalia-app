import { View } from "react-native";
import { Screen } from "@/components/ui/Screen";
import { PostList } from "@/components/ui/PostList";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
import { PostCategory } from "@/types/post";

type Post = {
  id: string;
  title: string;
  description: string;
  category: PostCategory;
  author: {
    name: string;
  };
  rewardAmount?: number;
};

const POSTS: Post[] = [
  {
    id: "1",
    title: "Regalo bicicleta",
    description: "Bicicleta en buen estado",
    category: "PRODUCT",
    author: { name: "Laura" },
  },
  {
    id: "2",
    title: "Ayuda con mudanza",
    description: "Este viernes por la tarde",
    category: "HELP",
    author: { name: "Miguel" },
    rewardAmount: 15,
  },
];

export default function Index() {
  return (
    <Screen>
      {/* Header */}
      <View className="flex-row items-center justify-between py-sm px-md">
        <Text variant="h3">Donalia</Text>
        <Button title="Entrar" size="inline" variant="secondary" />
      </View>

      {/* Feed */}
      <PostList posts={POSTS} />
    </Screen>
  );
}
