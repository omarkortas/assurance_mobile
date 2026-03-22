import { Text, View } from "react-native";

export default function DetailsScreen({ route }) {
  const { item } = route.params;

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>{item.name}</Text>

      <Text style={{ marginTop: 10, fontSize: 16 }}>{item.details}</Text>
    </View>
  );
}
