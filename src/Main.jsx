import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import RepositoryList from "./component/RepositoryList";

export default function Main() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <RepositoryList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
});
