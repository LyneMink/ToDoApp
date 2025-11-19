import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Stack } from "expo-router";
import { ScreenStack } from "react-native-screens";

const _layout = () => {
  return (
    <>

    {/* <ScreenStack> */}
      <Stack>
      <Stack.Screen name="index" options={{ heardershow: false }} />
        <Stack.Screen name="list" options={{ headerShown: false }} />
        <Stack.Screen name="details" options={{ headerShown: false }} />
        <Stack.Screen name="modal" options={{ headerShown: false }} />

      </Stack>
    {/* </ScreenStack> */}
    </>
  );
};

export default _layout;

const styles = StyleSheet.create({});
