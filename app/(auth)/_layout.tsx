import { RootState } from "@/redux/store";
import { Redirect, Stack } from "expo-router";
import { useSelector } from "react-redux";


export default function Layout() {
    const { isAuthenticated } = useSelector((state: RootState) => state.auth);

    if (isAuthenticated) {
        return <Redirect href='/(root)/(tabs)/home' />;
    }
    return (
        <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="signin" options={{ headerShown: false }} />
            <Stack.Screen name="signup" options={{ headerShown: false }} />
            <Stack.Screen name="changePassword" options={{ headerShown: false }} />
            <Stack.Screen name="forgetPassword" options={{ headerShown: false }} />
            <Stack.Screen name="verificationCode" options={{ headerShown: false }} />
            <Stack.Screen name="onboarding" options={{ headerShown: false }} />
        </Stack>
    )
}


