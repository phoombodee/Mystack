import { useRouter } from "expo-router";
import { Text, View, Pressable, Image } from "react-native";
import { StatusBar } from "expo-status-bar";
import { mainStyles, colors } from "../styles/style";

export default function Index() {
  const router = useRouter();

  return (
    <View style={mainStyles.container}>
      <StatusBar style="light" />

      <View style={mainStyles.header}>
        <Text style={mainStyles.systemText}>SYSTEM: ONLINE</Text>
        <Text style={mainStyles.versionText}>v1.0.0</Text>
      </View>

      {/* ── Avatar with neon ring + scanline ── */}
      <View style={mainStyles.avatarOuter}>
        <View style={mainStyles.avatarRing} />
        <Image source={require("../image/me.jpg")} style={mainStyles.avatarImage} />
        <View style={[mainStyles.avatarScanline, { top: '38%' }]} />
      </View>

      <Text style={[mainStyles.eyebrow, { color: colors.cyan }]}>// IDENTITY VERIFIED</Text>
      <Text style={mainStyles.title}>Mobile App</Text>
      <Text style={mainStyles.subtitle}>เลือกช่องทางเข้าถึงข้อมูลด้านล่าง</Text>

      <View style={mainStyles.divider}>
        <View style={mainStyles.dividerSegment} />
      </View>

      {/* ปุ่ม Education */}
      <Pressable
        onPress={() => router.push("/education")}
        style={({ pressed }) => [
          mainStyles.neonButton,
          { borderColor: colors.green },
          pressed && mainStyles.neonButtonPressed,
        ]}
      >
        <Text style={[mainStyles.buttonText, { color: colors.green }]}>
          ENTER EDUCATION
        </Text>
        <Text style={mainStyles.buttonHint}>ภูมิหลังด้านการศึกษา</Text>
      </Pressable>

      {/* ปุ่ม Contact */}
      <Pressable
        onPress={() => router.push("/contact")}
        style={({ pressed }) => [
          mainStyles.neonButton,
          { borderColor: colors.pink },
          pressed && mainStyles.neonButtonPressed,
        ]}
      >
        <Text style={[mainStyles.buttonText, { color: colors.pink }]}>
          CONNECT CONTACT
        </Text>
        <Text style={mainStyles.buttonHint}>ช่องทางการติดต่อ</Text>
      </Pressable>
    </View>
  );
}