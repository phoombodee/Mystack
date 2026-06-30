import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: "#0A0E17", // แถบหัวเรื่องสีดำเข้ากับธีม
        },
        headerTintColor: "#00F0FF", // ปุ่มย้อนกลับและข้อความหัวเรื่องเป็นฟ้านีออน
        headerTitleStyle: {
          fontWeight: "bold",
        },
        headerShadowVisible: false, // ปิดเส้นขอบใต้แฮดเดอร์ให้เนียนตา
      }}
    >
      <Stack.Screen name="index" options={{ title: "HOME" }} />
      <Stack.Screen name="contact" options={{ title: "CONTACT" }} />
      <Stack.Screen name="education" options={{ title: "EDUCATION" }} />
    </Stack>
  );
}