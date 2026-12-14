import { Stack } from "expo-router";
import * as Notifications from "expo-notifications";
import { useEffect } from "react";
import { router } from "expo-router";
import { Platform } from "react-native";

if (Platform.OS !== "web") {
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
}

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS === "web") return;

    const getInitialResponse = async () => {
      const response = await Notifications.getLastNotificationResponseAsync();
      if (response) {
        routeToMissionScreen(response);
      }
    };

    getInitialResponse();

    const responseSubscription =
      Notifications.addNotificationResponseReceivedListener(routeToMissionScreen);

    return () => responseSubscription.remove();
  }, []);

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Beranda" }} />
      <Stack.Screen name="local" options={{ title: "Notifikasi Lokal" }} />
      <Stack.Screen name="push" options={{ title: "Notifikasi Push" }} />
    </Stack>
  );
}

function routeToMissionScreen(
  response: Notifications.NotificationResponse,
) {
  const data = response.notification.request.content.data;
  const screen = typeof data?.screen === "string" ? data.screen : "/";

  router.push(screen);
}
