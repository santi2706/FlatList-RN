import { FlatList, StyleSheet, View } from "react-native";

import RepositoryItem from "./RepositoryItem";

const repositories = [
  {
    id: "1",
    fullName: "facebook/react",
    description:
      "A declarative, efficient, and flexible JavaScript library for building user interfaces.",
    language: "JavaScript",
    forksCount: 42000,
    stargazersCount: 220000,
    ratingAverage: 4.8,
    reviewCount: 1500,
    ownerAvatarUrl: "https://avatars.githubusercontent.com/u/69631?v=4",
  },
  {
    id: "2",
    fullName: "microsoft/vscode",
    description: "Visual Studio Code",
    language: "TypeScript",
    forksCount: 30000,
    stargazersCount: 160000,
    ratingAverage: 4.7,
    reviewCount: 1200,
    ownerAvatarUrl: "https://avatars.githubusercontent.com/u/6154722?v=4",
  },
  {
    id: "3",
    fullName: "vercel/next.js",
    description: "The React Framework",
    language: "TypeScript",
    forksCount: 24000,
    stargazersCount: 120000,
    ratingAverage: 4.9,
    reviewCount: 900,
    ownerAvatarUrl: "https://avatars.githubusercontent.com/u/14985020?v=4",
  },
];

export default function RepositoryList() {
  return (
    <FlatList
      data={repositories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <RepositoryItem {...item} />}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
  },
  separator: {
    height: 10,
  },
});
