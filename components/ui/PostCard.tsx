import { View, Pressable } from "react-native";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { Avatar } from "@/components/ui/Avatar";
import { CategoryBadge } from "./CategoryBadge";

type PostCategory =
    | "PRODUCT"
    | "JOB"
    | "HELP"
    | "HOUSING"
    | "TRANSPORT"
    | "VOLUNTEERING";

type Props = {
    title: string;
    description: string;
    category: PostCategory;
    author: {
        name: string;
        avatarUrl?: string;
    };
    rewardAmount?: number;
    onPress?: () => void;
};

export function PostCard({
    title,
    description,
    category,
    author,
    rewardAmount,
    onPress,
}: Props) {
    return (
        <Pressable onPress={onPress}>
            <Card className="p-card gap-2">
                {/* Top meta */}
                <View className="flex-row items-center justify-between">
                    <CategoryBadge category={category} />

                    {rewardAmount && (
                        <Text variant="caption" className="text-primary">
                            {rewardAmount} €
                        </Text>
                    )}
                </View>

                {/* Main content */}
                <View className="gap-1">
                    <Text variant="h4">{title}</Text>
                    <Text variant="body-sm" className="text-muted">
                        {description}
                    </Text>
                </View>

                {/* Author */}
                <View className="flex-row items-center gap-inline pt-xs">
                    <Avatar name={author.name} uri={author.avatarUrl} />
                    <Text variant="caption" className="text-muted">
                        {author.name}
                    </Text>
                </View>
            </Card>
        </Pressable>
    );
}
