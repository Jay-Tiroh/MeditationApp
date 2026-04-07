import { Colors } from "@/constants/colors";
import React from "react";
import { StyleSheet, View } from "react-native";

import BasicIll from "@/assets/images/basic-ill.svg";
import RelaxationIll from "@/assets/images/relaxation-ill.svg";
import Button from "@/components/general/Button";
import ThemedText from "@/components/general/ThemedText";

type CourseCardProps = {
  title: string;
  titleColor: string;
  subtitle: string;
  subtitleColor: string;
  time: string;
  timeColor: string;
  btnColor: string;
  btnTextColor: string;
  ill: React.ComponentType<{ width?: number; height?: number; style?: object }>;
  bgColor: string;
};

const courseCardData: CourseCardProps[] = [
  {
    title: "Basics",
    titleColor: Colors.textLight,
    subtitle: "COURSE",
    subtitleColor: Colors.grey200,
    time: "3-10 MIN",
    timeColor: Colors.textGrey,
    btnColor: Colors.btnTextLight,
    btnTextColor: Colors.textPrimary,
    ill: BasicIll,
    bgColor: Colors.textPurple,
  },
  {
    title: "Relaxation",
    titleColor: Colors.textPrimary,
    subtitle: "MUSIC",
    subtitleColor: Colors.grey750,
    time: "3-10 MIN",
    timeColor: Colors.grey750,
    btnColor: Colors.textPrimary,
    btnTextColor: Colors.pickerLight,
    ill: RelaxationIll,
    bgColor: Colors.softBrown,
  },
];

const CourseCards = () => {
  return (
    <View
      style={{
        gap: 20,
        flexDirection: "row",
        paddingHorizontal: 30,
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {courseCardData.map((Card, index) => (
        <View
          key={index}
          style={{
            backgroundColor: Card.bgColor,
            borderRadius: 10,
            width: "50%",
            height: 210,
            //   padding: 15,
          }}
        >
          <Card.ill style={styles.ill} />
          <View
            style={{
              gap: 10,
              padding: 15,
              width: "100%",
              height: "100%",
              justifyContent: "center",
              bottom: 0,
              left: 0,
            }}
          >
            <View style={{ gap: 10 }}>
              <ThemedText
                weight="bold"
                customStyles={{
                  color: Card.titleColor,
                  fontSize: 18,
                  lineHeight: 1.08 * 18,
                }}
              >
                {Card.title}
              </ThemedText>
              <ThemedText
                weight="medium"
                customStyles={{
                  color: Card.subtitleColor,
                  fontSize: 11,
                  lineHeight: 1.08 * 11,
                  letterSpacing: 0.05 * 11,
                }}
              >
                {Card.subtitle}
              </ThemedText>
            </View>
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                width: "100%",
                position: "absolute",
                bottom: 15,
                left: 15,
                //   alignSelf: "flex-end",
              }}
            >
              <ThemedText
                weight="medium"
                customStyles={{
                  color: Card.timeColor,
                  fontSize: 11,
                  lineHeight: 1.08 * 11,
                  letterSpacing: 0.05 * 11,
                }}
              >
                {Card.time}
              </ThemedText>
              <Button
                customStyles={{
                  borderRadius: 25,
                  backgroundColor: Card.btnColor,
                  width: 70,
                  height: 40,
                  padding: 0,
                  justifyContent: "center",
                  alignItems: "center",
                }}
                action={"/home/course-details"}
              >
                <ThemedText
                  weight="medium"
                  customStyles={{
                    fontSize: 12,
                    lineHeight: 1.08 * 12,
                    letterSpacing: 0.05 * 12,
                    color: Card.btnTextColor,
                  }}
                >
                  START
                </ThemedText>
              </Button>
            </View>
          </View>
        </View>
      ))}
    </View>
  );
};

export default CourseCards;

const styles = StyleSheet.create({
  ill: {
    position: "absolute",
    top: 0,
    right: 0,
    width: "100%",
  },
});
