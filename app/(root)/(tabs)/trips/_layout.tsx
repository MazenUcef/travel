import { RootState } from "@/redux/store";
import { Redirect, Stack } from "expo-router";
import React from "react";
import { useSelector } from "react-redux";

export default function Layout() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  if (!isAuthenticated) return <Redirect href={"/(auth)/signin"} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
