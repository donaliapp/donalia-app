import { View, Pressable } from "react-native";
import { Card } from "@/components/ui/Card";
import { Text } from "@/components/ui/Text";
import { Button } from "@/components/ui/Button";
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
            <Card className="p-card gap-stack">
                {/* Header */}
                <View className="flex-row items-center gap-inline">
                    <Avatar name={author.name} uri={author.avatarUrl} />

                    <View className="flex-1">
                        <Text variant="body">{author.name}</Text>
                        <CategoryBadge category={category} />
                    </View>
                </View>

                {/* Content */}
                <View className="gap-1">
                    <Text variant="h4">{title}</Text>
                    <Text variant="body-sm" className="text-secondary">
                        {description}
                    </Text>
                </View>

                {/* Footer */}
                <View className="flex-row items-center justify-between">
                    {rewardAmount ? (
                        <Text variant="body" className="text-primary">
                            {rewardAmount} €
                        </Text>
                    ) : (
                        <View />
                    )}

                    <Button title="Ver" size="inline" />
                </View>
            </Card>
        </Pressable>
    );
}
