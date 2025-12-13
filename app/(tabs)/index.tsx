import { Screen } from "@/components/ui/Screen";
import { PostList } from "@/components/ui/PostList";
import { PostCategory } from "@/types/post";


const POSTS = [
    {
        id: "1",
        title: "Regalo bicicleta",
        description: "Bicicleta en buen estado",
        category: "PRODUCT" as PostCategory,
        author: { name: "Laura" },
    },
    {
        id: "2",
        title: "Presto coche",
        description: "Coche con 4 años",
        category: "PRODUCT" as PostCategory,
        author: { name: "Juan" },
    },
    {
        id: "3",
        title: "Regalo alimentos",
        description: "Alimentos para perro",
        category: "PRODUCT" as PostCategory,
        author: { name: "Juan" },
    },
];

export default function Index() {
    return (
        <Screen>
            <PostList posts={POSTS} />
        </Screen>
    );
}
