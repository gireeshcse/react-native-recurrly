import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignIn() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Sign In Screen
      </Text>  
        <Link href="/sign-up" className="mt-4 rounded bg-primary text-white p-4">Sing Up</Link>
    </View>
  );
}
