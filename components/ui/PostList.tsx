import { FlatList, View } from "react-native";
import { PostCard } from "./PostCard";
import { Text } from "@/components/ui/Text";
import { PostCategory } from "@/types/post";

type Post = {
    id: string;
    title: string;
    description: string;
    category: PostCategory;
    author: {
        name: string;
        avatarUrl?: string;
    };
    rewardAmount?: number;
};

type Props = {
    posts: Post[];
    onPressPost?: (post: Post) => void;
};


export function PostList({ posts, onPressPost }: Props) {
    if (posts.length === 0) {
        return (
            <View className="py-10">
                <Text variant="body" className="text-center text-muted">
                    No hay publicaciones todavía
                </Text>
            </View>
        );
    }

    return (
        <FlatList
            data={posts}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ gap: 16 }}
            renderItem={({ item }) => (
                <PostCard
                    title={item.title}
                    description={item.description}
                    category={item.category}
                    author={item.author}
                    rewardAmount={item.rewardAmount}
                    onPress={() => onPressPost?.(item)}
                />
            )}
        />
    );
}
