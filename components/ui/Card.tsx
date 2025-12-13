import { View, ViewProps } from "react-native";

type Props = ViewProps & {
    children: React.ReactNode;
};

export function Card({ children, className = "", ...props }: Props) {
    return (
        <View
            {...props}
            className={`bg-surface dark:bg-dark-surface rounded-lg shadow-sm ${className}`}
        >
            {children}
        </View>
    );
}
