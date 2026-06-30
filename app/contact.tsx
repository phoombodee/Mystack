import { Text, View } from "react-native";
import { mainStyles, colors } from "../styles/style";

export default function Contact() {
  return (
    <View style={mainStyles.container}>
      <Text style={[mainStyles.eyebrow, { color: colors.pink }]}>// CHANNEL.OPEN</Text>
      <Text style={[mainStyles.title, { color: colors.pink, fontSize: 30 }]}>
        Contact Me
      </Text>

      <View style={mainStyles.divider}>
        <View style={mainStyles.dividerSegment} />
      </View>

      <View style={[mainStyles.card, { borderColor: colors.surfaceLine }]}>
        <View style={[mainStyles.cornerTL, { borderColor: colors.pink }]} />
        <View style={[mainStyles.cornerTR, { borderColor: colors.pink }]} />
        <View style={[mainStyles.cornerBL, { borderColor: colors.pink }]} />
        <View style={[mainStyles.cornerBR, { borderColor: colors.pink }]} />

        <Text style={[mainStyles.cardTitle, { color: colors.pink }]}>
          ⚡ SECURE CONNECTION
        </Text>

        <Text style={[mainStyles.bodyText, { marginBottom: 20 }]}>
          Lorem ipsum dolor sit amet adipisicing elit. สามารถติดต่อผมได้ตามช่องทางเข้ารหัสสัญญาณด้านล่างนี้ได้ตลอด 24 ชั่วโมง
        </Text>

        <View style={{ gap: 14, borderTopWidth: 1, borderColor: colors.surfaceLine, paddingTop: 16 }}>
          <Text style={{ color: colors.white, fontSize: 15 }}>
            <Text style={{ color: colors.pink, fontWeight: '800' }}>🔗 SIGNAL:</Text> @neon_developer
          </Text>
          <Text style={{ color: colors.white, fontSize: 15 }}>
            <Text style={{ color: colors.pink, fontWeight: '800' }}>📧 NODE-MAIL:</Text> cyber@darknet.io
          </Text>
        </View>
      </View>
    </View>
  );
}