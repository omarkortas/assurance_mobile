import { Text, TouchableOpacity } from "react-native";

export default function Card({ item, navigation }) {
  return (
    <TouchableOpacity
      onPress={() => navigation.navigate("Details", { item })}
      style={{
        backgroundColor: "white",
        padding: 15,
        borderRadius: 15,
        marginBottom: 10,
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
      }}
    >
      <Text style={{ fontSize: 18, fontWeight: "bold" }}>{item.name}</Text>
      <Text style={{ marginTop: 5 }}>{item.description}</Text>
    </TouchableOpacity>
  );
}
