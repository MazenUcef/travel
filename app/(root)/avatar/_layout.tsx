import React from "react";
import { Redirect, Stack } from "expo-router";
import { useSelector } from "react-redux";
import { RootState } from "@/redux/store";

export default function Layout() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  if (!isAuthenticated) return <Redirect href={"/(auth)/signin"} />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
