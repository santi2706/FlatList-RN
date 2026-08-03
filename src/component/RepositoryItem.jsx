import { Image, StyleSheet, Text, View } from "react-native";

export default function RepositoryItem({
  fullName,
  description,
  language,
  forksCount,
  stargazersCount,
  ratingAverage,
  reviewCount,
  ownerAvatarUrl,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={{ uri: ownerAvatarUrl }} style={styles.avatar} />
        <View style={styles.headerText}>
          <Text style={styles.fullName}>{fullName}</Text>
          <Text style={styles.description}>{description}</Text>
          <View style={styles.languageBadge}>
            <Text style={styles.languageText}>{language}</Text>
          </View>
        </View>
      </View>

      <View style={styles.stats}>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{stargazersCount}</Text>
          <Text style={styles.statLabel}>Stars</Text>
        </View>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{forksCount}</Text>
          <Text style={styles.statLabel}>Forks</Text>
        </View>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{reviewCount}</Text>
          <Text style={styles.statLabel}>Reviews</Text>
        </View>
        <View style={styles.statBlock}>
          <Text style={styles.statValue}>{ratingAverage}</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 10,
    padding: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  header: {
    flexDirection: "row",
    alignItems: "flex-start",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    marginRight: 12,
  },
  headerText: {
    flex: 1,
  },
  fullName: {
    fontSize: 16,
    fontWeight: "700",
    color: "#24292f",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#57606a",
    marginBottom: 8,
  },
  languageBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#0366d6",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  languageText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
  },
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 12,
  },
  statBlock: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 14,
    fontWeight: "700",
    color: "#24292f",
  },
  statLabel: {
    fontSize: 12,
    color: "#57606a",
    marginTop: 2,
  },
});
