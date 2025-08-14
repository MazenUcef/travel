import { RootState } from "@/redux/store";
import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { useSelector } from "react-redux";

export default function SplashScreen() {
  const router = useRouter()
  const { isAuthenticated } = useSelector((state: RootState) => state.auth)

  useEffect(() => {
    if (isAuthenticated) {
      router.replace("/(root)/(tabs)/home")
      return;
    }


    const timer = setTimeout(() => {
      router.replace('/(auth)/onboarding')
    })

    return () => clearTimeout(timer)
  }, [isAuthenticated])
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Splash Screen</Text>
    </View>
  );
}
