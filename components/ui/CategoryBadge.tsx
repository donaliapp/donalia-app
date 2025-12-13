import { View } from "react-native";
import { Text } from "./Text";

type PostCategory =
    | "PRODUCT"
    | "JOB"
    | "HELP"
    | "HOUSING"
    | "TRANSPORT"
    | "VOLUNTEERING";

const CATEGORY_LABELS: Record<PostCategory, string> = {
    PRODUCT: "Producto",
    JOB: "Trabajo",
    HELP: "Ayuda",
    HOUSING: "Alojamiento",
    TRANSPORT: "Transporte",
    VOLUNTEERING: "Voluntariado",
};

const CATEGORY_STYLES: Record<PostCategory, string> = {
    PRODUCT: "bg-primary-light text-primary",
    JOB: "bg-warning/20 text-warning",
    HELP: "bg-success/20 text-success",
    HOUSING: "bg-secondary/20 text-secondary",
    TRANSPORT: "bg-primary/10 text-primary",
    VOLUNTEERING: "bg-success/10 text-success",
};

type Props = {
    category: PostCategory;
};

export function CategoryBadge({ category }: Props) {
    return (
        <View
            className={` border border-border-soft self-start px-2 py-0.5 rounded-full ${CATEGORY_STYLES[category]}`}
        >
            <Text variant="caption">
                {CATEGORY_LABELS[category]}
            </Text>
        </View>
    );
}
