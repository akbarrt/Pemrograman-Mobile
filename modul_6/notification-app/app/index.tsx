import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Modul 6 - Push Notification</Text>
      <Link href="/local" style={styles.link}>
        Buka Notifikasi Lokal
      </Link>
      <Link href="/push" style={styles.link}>
        Buka Notifikasi Push
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  link: {
    color: "#2563eb",
    fontSize: 16,
  },
});
