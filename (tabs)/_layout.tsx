import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: "#1E90FF"
        },
        headerTintColor: "#fff",
        tabBarActiveTintColor: "#1E90FF"
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          )
        }}
      />

      <Tabs.Screen
        name="sobre"
        options={{
          title: "Sobre",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" size={size} color={color} />
          )
        }}
      />
    </Tabs>
  );
}
    
    <Tabs
    screenOptions = {{
      headerStyle: {
        backgroundColor: "#ff381e"
      },
      headerTintColor: "#fff",
      headerTitleStyle: {
        fontWeight: "bold"
      }
    }}
  >
    <Tabs.Screen
      name = "index"
      options = {{
        title: "Home"
      }}
    />
    
    <Tabs.Screen
      name = "explore"
      options = {{
        title: "Explorar"
      }}
    />

  </Tabs>
  