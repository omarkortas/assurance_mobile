import { useState } from "react";
import { Text, TouchableOpacity, View } from "react-native";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <View style={{ backgroundColor: "#1e293b", padding: 15 }}>
      <TouchableOpacity onPress={() => setOpen(!open)}>
        <Text style={{ color: "white", fontSize: 18 }}>Assurance de Vie ▼</Text>
      </TouchableOpacity>

      {open && (
        <View
          style={{
            backgroundColor: "white",
            marginTop: 10,
            borderRadius: 10,
            padding: 10,
          }}
        >
          <Text style={{ padding: 8 }}>Vie Classique</Text>
          <Text style={{ padding: 8 }}>Épargne</Text>
          <Text style={{ padding: 8 }}>Retraite</Text>
        </View>
      )}
    </View>
  );
}
