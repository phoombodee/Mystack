import { Text, View } from "react-native";
import { mainStyles, colors } from "../styles/style";

export default function Education() {
  return (
    <View style={mainStyles.container}>
      <Text style={[mainStyles.eyebrow, { color: colors.green }]}>// BACKGROUND.LOG</Text>
      <Text style={[mainStyles.title, { color: colors.green, fontSize: 30 }]}>
        Education
      </Text>

      <View style={mainStyles.divider}>
        <View style={mainStyles.dividerSegment} />
      </View>

      <View style={[mainStyles.card, { borderColor: colors.surfaceLine }]}>
        <View style={[mainStyles.cornerTL, { borderColor: colors.green }]} />
        <View style={[mainStyles.cornerTR, { borderColor: colors.green }]} />
        <View style={[mainStyles.cornerBL, { borderColor: colors.green }]} />
        <View style={[mainStyles.cornerBR, { borderColor: colors.green }]} />

        <Text style={[mainStyles.cardTitle, { color: colors.green }]}>
          🚀 Computer Science
        </Text>

        <Text style={mainStyles.bodyText}>
          Lorem ipsum dolor sit amet consectetur adipisicing elit.
          เรียนรู้การพัฒนาแอปพลิเคชันยุคใหม่ด้วยเทคโนโลยีล้ำอนาคต มุ่งเน้นการเขียนโค้ดที่ทรงพลัง
        </Text>

        <View style={mainStyles.tagContainer}>
          <Text style={[mainStyles.tag, { borderColor: colors.green, color: colors.green }]}>React Native</Text>
          <Text style={[mainStyles.tag, { borderColor: colors.green, color: colors.green }]}>Expo Router</Text>
          <Text style={[mainStyles.tag, { borderColor: colors.green, color: colors.green }]}>TypeScript</Text>
        </View>
      </View>
    </View>
  );
}