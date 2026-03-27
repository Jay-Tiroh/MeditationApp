// import React, { useRef } from "react";
// import {
//   NativeScrollEvent,
//   NativeSyntheticEvent,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from "react-native";

// const ITEM_H = 48;
// const VISIBLE = 5;
// const CENTER = Math.floor(VISIBLE / 2);
// const LOOP = 5; // small = fast

// type DrumColumnProps = {
//   items: string[];
//   initialIndex?: number;
//   onChange?: (value: string, index: number) => void;
//   width?: number;
// };

// const DrumColumn = ({
//   items,
//   initialIndex = 0,
//   onChange,
//   width = 70,
// }: DrumColumnProps) => {
//   const ref = useRef<ScrollView>(null);

//   // small loop (fast)
//   const looped = Array(LOOP).fill(items).flat();

//   const padded = [
//     ...Array(CENTER).fill(""),
//     ...looped,
//     ...Array(CENTER).fill(""),
//   ];

//   const baseIndex = items.length * Math.floor(LOOP / 2);

//   const handleEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
//     const y = e.nativeEvent.contentOffset.y;

//     const index = Math.round(y / ITEM_H);

//     const rawIndex = (index - CENTER) % items.length;
//     const safeIndex = rawIndex < 0 ? rawIndex + items.length : rawIndex;

//     onChange?.(items[safeIndex], safeIndex);

//     // only reset if near edges (no animation = no jump)
//     if (index < items.length || index > items.length * (LOOP - 1)) {
//       const resetIndex = baseIndex + safeIndex;

//       ref.current?.scrollTo({
//         y: (resetIndex + CENTER) * ITEM_H,
//         animated: false,
//       });
//     }
//   };

//   return (
//     <View style={{ width, height: ITEM_H * VISIBLE, overflow: "hidden" }}>
//       <ScrollView
//         ref={ref}
//         showsVerticalScrollIndicator={false}
//         snapToInterval={ITEM_H}
//         decelerationRate="fast"
//         contentOffset={{
//           x: 0,
//           y: (baseIndex + initialIndex + CENTER) * ITEM_H,
//         }}
//         onMomentumScrollEnd={handleEnd}
//         scrollEventThrottle={16}
//       >
//         {padded.map((item, i) => (
//           <View key={i} style={styles.item}>
//             <Text style={styles.itemText}>{item}</Text>
//           </View>
//         ))}
//       </ScrollView>
//     </View>
//   );
// };

// const hours = Array.from({ length: 12 }, (_, i) =>
//   String(i + 1).padStart(2, "0"),
// );

// const minutes = Array.from({ length: 60 }, (_, i) =>
//   String(i).padStart(2, "0"),
// );

// const periods = ["AM", "PM"];

// const TimePicker = () => {
//   return (
//     <View style={styles.container}>
//       <View style={styles.selector} pointerEvents="none" />

//       <DrumColumn
//         items={hours}
//         initialIndex={10}
//         onChange={(v) => console.log("Hour:", v)}
//       />

//       <DrumColumn
//         items={minutes}
//         initialIndex={29}
//         onChange={(v) => console.log("Minute:", v)}
//       />

//       <DrumColumn
//         items={periods}
//         width={60}
//         onChange={(v) => console.log("Period:", v)}
//       />
//     </View>
//   );
// };

// export default TimePicker;

// const styles = StyleSheet.create({
//   container: {
//     flexDirection: "row",
//     backgroundColor: "#F2F2F7",
//     borderRadius: 14,
//     paddingHorizontal: 16,
//     paddingVertical: 8,
//     alignItems: "center",
//     gap: 6,
//     position: "relative",
//   },

//   selector: {
//     position: "absolute",
//     left: 12,
//     right: 12,
//     top: "50%",
//     marginTop: -ITEM_H / 2,
//     height: ITEM_H,
//     borderTopWidth: 1,
//     borderBottomWidth: 1,
//     borderColor: "#C8C8CC",
//     borderRadius: 6,
//     zIndex: 2,
//   },

//   item: {
//     height: ITEM_H,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   itemText: {
//     fontSize: 20,
//     color: "#1A1A1A",
//   },
// });

import React from "react";
import { StyleSheet, View } from "react-native";
import ThemedText from "./ThemedText";

const TimePicker = () => {
  return (
    <View
      style={{
        backgroundColor: "#F2F2F7",
        borderRadius: 14,
        paddingHorizontal: 20,
        height: 200,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <ThemedText type="title" color="secondary" weight="medium">
        Time Picker Coming Soon
      </ThemedText>
    </View>
  );
};

export default TimePicker;

const styles = StyleSheet.create({});
