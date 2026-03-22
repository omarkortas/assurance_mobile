import { FlatList, View } from "react-native";
import Card from "../components/Card";
import Navbar from "../components/Navbar";
import { assurances } from "../data/assurances";

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, backgroundColor: "#f1f5f9" }}>
      <Navbar />

      <View style={{ padding: 15 }}>
        <FlatList
          data={assurances}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Card item={item} navigation={navigation} />
          )}
        />
      </View>
    </View>
  );
}
