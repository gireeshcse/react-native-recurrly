import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function SignUp() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Sign Up Screen
      </Text>
      <Link href="/sign-in" className="mt-4 rounded bg-primary text-white p-4">
          Go to Sign In
      </Link>
    </View>
  );
}
