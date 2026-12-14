import { useState } from "react";
import { Button, Platform, StyleSheet, Text, View } from "react-native";
import * as Clipboard from "expo-clipboard";
import { registerForPushNotificationsAsync } from "../lib/notificationService";

export default function PushNotificationScreen() {
  const [token, setToken] = useState<string | null>(null);
  const [message, setMessage] = useState("");

  const register = async () => {
    if (Platform.OS === "web") {
      setMessage("Registrasi push memerlukan aplikasi Android atau iOS di perangkat fisik.");
      return;
    }

    try {
      const pushToken = await registerForPushNotificationsAsync();
      setToken(pushToken);
      setMessage(
        pushToken
          ? "Token push berhasil didapatkan."
          : "Token tidak didapatkan. Periksa izin dan gunakan perangkat fisik.",
      );
    } catch (error) {
      setMessage(
        error instanceof Error ? `Gagal: ${error.message}` : `Gagal: ${String(error)}`,
      );
    }
  };

  const copyToken = async () => {
    if (!token) return;

    try {
      await Clipboard.setStringAsync(token);
      setMessage("Token berhasil disalin.");
    } catch (error) {
      setMessage(
        error instanceof Error ? `Gagal menyalin token: ${error.message}` : `Gagal menyalin token: ${String(error)}`,
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifikasi Push</Text>
      <Button title="Daftar dan ambil Expo Push Token" onPress={register} />
      <Text selectable style={styles.token}>
        {token ?? "Token belum tersedia."}
      </Text>
      <Button title="Salin Token" onPress={copyToken} disabled={!token} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
  },
  token: {
    textAlign: "center",
  },
  message: {
    textAlign: "center",
  },
});
