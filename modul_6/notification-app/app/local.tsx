import { useState } from "react";
import { Button, Platform, StyleSheet, Text, View } from "react-native";
import { scheduleFiveSecondNotification } from "../lib/code1";
import {
  completeMissionAndCancelAlert,
  startMissionWithReminder,
} from "../lib/code2";

export default function LocalNotificationScreen() {
  const [message, setMessage] = useState("");

  const runAction = async (action: () => Promise<void>, successMessage: string) => {
    if (Platform.OS === "web") {
      setMessage("Notifikasi lokal hanya dapat diuji di aplikasi Android atau iOS.");
      return;
    }

    try {
      await action();
      setMessage(successMessage);
    } catch (error) {
      setMessage(
        error instanceof Error ? `Gagal: ${error.message}` : `Gagal: ${String(error)}`,
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Notifikasi Lokal</Text>
      <Text style={styles.sectionTitle}>Codelab 1 - Alarm harian</Text>
      <Button
        title="Jadwalkan alarm pukul 12.00"
        onPress={() =>
          runAction(
            scheduleFiveSecondNotification,
            "Alarm harian berhasil dijadwalkan pukul 12.00.",
          )
        }
      />

      <Text style={styles.sectionTitle}>Codelab 2 - Batalkan pengingat</Text>
      <Button
        title="Mulai misi (pengingat 30 menit)"
        onPress={() =>
          runAction(startMissionWithReminder, "Pengingat misi dijadwalkan.")
        }
      />
      <Button
        title="Selesaikan misi dan batalkan pengingat"
        onPress={() =>
          runAction(
            completeMissionAndCancelAlert,
            "Perintah pembatalan pengingat dijalankan.",
          )
        }
      />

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
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginTop: 8,
  },
  message: {
    textAlign: "center",
  },
});
