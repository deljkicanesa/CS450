import React from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from "react-native";

const timeImg = require("./assets/time.png");
const mailImg = require("./assets/mail.png");
const circleHeartImg = require("./assets/circleheart.png");
const pictureImg = require("./assets/picture.png");

const wifiImg = require("./assets/wifi.png");
const signalImg = require("./assets/signal.png");
const batteryImg = require("./assets/batery.png");

const avatarImg = require("./assets/avatar.png");

const skillsRaw = require("./skills.json");

export default function App() {
  const skillItems = Array.isArray(skillsRaw)
    ? skillsRaw
    : Array.isArray(skillsRaw?.skills)
      ? skillsRaw.skills
      : [];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.pageBg}>
        <View style={styles.phoneFrame}>
          <View style={styles.statusBar}>
            <View style={styles.statusLeft}>
              <Image source={timeImg} style={styles.statusIconTime} />
              <Image source={mailImg} style={styles.statusIconMail} />
              <Image
                source={circleHeartImg}
                style={styles.statusIconCircleHeart}
              />
              <Image
                source={pictureImg}
                style={styles.statusIconPicture}
              />
              <View style={styles.statusDot} />
            </View>

            <View style={styles.statusRight}>
              <Image source={wifiImg} style={styles.statusIconWifi} />
              <Image source={signalImg} style={styles.statusIconSignal} />
              <Text style={styles.statusPercentText}>77%</Text>
              <Image source={batteryImg} style={styles.statusIconBattery} />
            </View>
          </View>

          <ScrollView
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.card}>
              <Image source={avatarImg} style={styles.avatar} />

            
              <Text style={styles.nameText}>Christopher Thistlewood</Text>

              <Text style={styles.paragraphText}>
              Lorem ipsum dolor sit amet, consectetur adipiscing{"\n"}
              elit. Duis in urna a mi mattis fermentum at non{"\n"}
              nisi. Class aptent taciti sociosqu ad litora torquent{"\n"}
              per conubia nostra, per inceptos himenaeos.{"\n"}
              Maecenas molestie, augue eget dapibus tempor,{"\n"}
              massa elit auctor orci, vel placerat leo orci quis{"\n"}
              diam. Maecenas non hendrerit lectus. Donec ut{"\n"}
              vestibulum sem, ultricies pretium tortor. Vestibulum{"\n"}
              sed et.
              </Text>
              

              <View style={styles.divider} />

              <View style={styles.skillsContainer}>
                <View style={styles.row}>
                    <View style={[styles.badge, { backgroundColor: "#4FC3F7" }]}>
                      <Text style={styles.badgeText}>HTML+CSS 💪</Text>
                </View>
             <View style={[styles.badge, { backgroundColor: "#FFD54F" }]}>
                <Text style={styles.badgeText}>JavaScript 👶</Text>
            </View>
            </View>
  <View style={styles.row}>
    <View style={[styles.badge, { backgroundColor: "#A5D6A7" }]}>
      <Text style={styles.badgeText}>Web Design 💪</Text>
    </View>
    <View style={[styles.badge, { backgroundColor: "#FF7043" }]}>
      <Text style={styles.badgeText}>Git and GitHub 👍</Text>
    </View>
  </View>
  <View style={[styles.row, { marginBottom: 0 }]}>
    <View style={[styles.badge, { backgroundColor: "#42A5F5" }]}>
      <Text style={styles.badgeText}>React 💪</Text>
    </View>
    <View style={[styles.badge, { backgroundColor: "#E53935" }]}>
      <Text style={styles.badgeText}>Angular 👶</Text>
    </View>
  </View>
</View>
            <View style={styles.bottomNav}>
              <Text style={styles.navIcon}>|||</Text>
              <Text style={styles.navIcon}>◯</Text>
              <Text style={styles.navIcon}>‹</Text>
            </View>


            </View>
          </ScrollView>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  skillsContainer: {
    flexDirection: "column",
  },
  bottomNav: {
    marginTop: 90,
    paddingBottom: 14,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
  
  navIcon: {
    fontSize: 18,
    color: "#777",
  },
  row: {
    flexDirection: "row",
    marginBottom: 8,
  },
  badgeText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "600",
  },

  safeArea: {
    flex: 1,
    backgroundColor: "#f2f2f2",
  },
  pageBg: {
    flex: 1,
    backgroundColor: "#f2f2f2",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 24,
  },
  phoneFrame: {
    width: 360,
    height: 720,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: "#000",
    borderRadius: 0,
    overflow: "hidden",
  },
  statusBar: {
    height: 28,
    paddingHorizontal: 8,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
  },
  statusLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  statusIconTime: {
    width: 96,
    height: 96,
    resizeMode: "contain",
    marginRight: 2,
    marginTop:6,
  },
  statusIconMail: {
    width: 25,
    height: 25,
    resizeMode: "contain",
    marginRight: 3,
    marginLeft:-37,
    marginTop:3,
  },
  statusIconCircleHeart: {
    width: 37,
    height: 45,
    resizeMode: "contain",
    marginRight: -5,
    marginLeft:-10,
    marginTop:4
  },
  statusIconPicture: {
    width: 27,
    height: 10,
    resizeMode: "contain",
    marginRight:-4,
    marginLeft:-14,
    marginTop:2,
  },
  statusDot: {
    width: 3.4,
    height: 3,
    backgroundColor: "#000",
    borderRadius: 6,
    marginRight: -30,
  },
  statusIconWifi: {
    width: 12,
    height: 9,
    resizeMode: "contain",
    marginRight: 2,
  },
  statusIconSignal: {
    width: 11,
    height: 9,
    resizeMode: "contain",
    marginRight: 2,
  },
  statusIconBattery: {
    width: 13,
    height: 13,
    resizeMode: "contain",
    marginRight: -2,
    marginTop:1,
    marginLeft:-3,
  },
  statusPercentText: {
    fontSize: 9,
    color: "#111",
    marginRight: 2,
    fontWeight: "600",
  },
  scroll: {
    flex: 1,
    
  },
  scrollContent: {
    paddingHorizontal: 25,
    paddingTop: 8,
    paddingBottom: 24,
  },
  card: {
    flex: 1,
  },
  avatar: {
    width: "100%",
    height: 140,
    alignSelf: "center",
    resizeMode: "cover",
    borderRadius: 0,
    marginTop: 58,
    marginBottom: 10,
  
  },
  coverImage: {
    width: "100%",
    height: 150,
    borderRadius: 16,
    resizeMode: "cover",
    marginBottom: 14,
  },
  nameText: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111",
    marginTop: 0,
    marginBottom: 8,
  },
  paragraphText: {
    fontSize: 13,
    lineHeight: 14,
    color: "#222",
    textAlign: "left",
    
  },
  divider: {
    height: 1,
    marginVertical: 14,
    backgroundColor: "#d9d9d9",
    
  },
  badgesWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  badge: {
    borderRadius: 9,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginRight: 8,
    marginBottom: 8,
  },
  badgeText: {
    color: "#000",
    fontSize: 12,
    fontWeight: "700",
  },
});

