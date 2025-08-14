import {ImageBackground,StyleSheet,Text,TouchableOpacity,View} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import { Images } from "@/constants";
import { BlurView } from "expo-blur";
import { ToLeftArrowIcon } from "@/assets/icons/Excursions/ToLeftArrowIcon";
import { router } from "expo-router";
import Ring from "@/assets/icons/Home/Ring";
import UpcomingTrips from "@/components/Tabs/Trips/UpcomingTrips";
import HistoryTrips from "@/components/Tabs/Trips/HistoryTrips";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/redux/store";
import { clearCartHistory, getCartHistory } from "@/redux/slices/MyTripsSlice";



export default function Trips() {
  const [activeTab, setActiveTab] = useState<"Upcoming trips" | "History">("Upcoming trips");
  const dispatch = useDispatch<AppDispatch>();
  const isMounted = useRef(true);
  const tabs = [
    { id: 1, name: "Upcoming trips" },
    { id: 2, name: "History" }
  ] as const;

  useEffect(() => {
    const fetchDataSequentially = async () => {
      if (!isMounted.current) return;

      try {
        dispatch(clearCartHistory());

        await dispatch(getCartHistory({ page: 1})).unwrap();
      } catch (error) {
        console.error("Error fetching cart history:", error);
      }
    };

    fetchDataSequentially();

    return () => {
      isMounted.current = false;
    };
  }, [dispatch]);

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Images.mainbg}
        resizeMode="cover"
        style={styles.headerBackground}
      >
        <View
          style={styles.scrollContainer}
        >
          <View style={styles.headerContent}>
            <View>
              <TouchableOpacity
                onPress={() => router.back()}
                activeOpacity={0.8}
                style={styles.backButton}
              >
                <BlurView
                  intensity={23.1}
                  tint="light"
                  style={StyleSheet.absoluteFill}
                />
                <ToLeftArrowIcon />
              </TouchableOpacity>
            </View>
            <View>
              <Text style={styles.headerTitle}>My Trips</Text>
            </View>
            <View>
              <TouchableOpacity
                style={styles.notificationButton}
                onPress={() => router.replace("/(auth)/signin")}
                activeOpacity={0.8}
              >
                <BlurView
                  intensity={23.1}
                  tint="light"
                  style={StyleSheet.absoluteFill}
                />
                <Ring />
                <View style={styles.notificationBadge}></View>
              </TouchableOpacity>
            </View>
          </View>
          <View style={styles.tabsContent}>
            <View style={styles.tabsContainer}>
              {tabs.map((tab) => (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => setActiveTab(tab.name)}
                  activeOpacity={0.8}
                >
                  <View>
                    <Text
                      style={[
                        styles.tabText,
                        activeTab === tab.name && styles.activeTab,
                      ]}
                    >
                      {tab.name}
                    </Text>
                  </View>
                </TouchableOpacity>
              ))}
            </View>
            
            {activeTab === "Upcoming trips" && <UpcomingTrips />}
            {activeTab === "History" && <HistoryTrips />}
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  scrollContainer: {
    flexGrow: 1,
  },
  headerBackground: {
    flex: 1,
  },
  headerContent: {
    marginTop: 53,
    marginBottom: 29,
    marginHorizontal: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    width: 48,
    height: 48,
    overflow: "hidden",
    borderRadius: 500,
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "500",
    color: "white",
  },
  notificationButton: {
    width: 48,
    height: 48,
    padding: 6,
    borderRadius: 200,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  tabsContent: {
  backgroundColor: "white",
  borderTopRightRadius: 32,
  borderTopLeftRadius: 32,
  paddingVertical: 21,
  flex: 1,
},
  notificationBadge: {
    width: 9,
    height: 9,
    borderRadius: 200,
    backgroundColor: "#F68924",
    position: "absolute",
    borderWidth: 1,
    borderColor: "white",
    top: 14,
    right: 12,
  },
  tabText: {
    fontSize: 16,
    fontWeight: 500,
        paddingVertical:4
  },
  activeTab: {
    color:"#2F51A1",
    borderBottomColor:"#2F51A1",
    borderBottomWidth:2,
  },
  tabsContainer: {
  flexDirection: 'row',
  justifyContent:"center",
  alignItems:"center",
  gap:100,
  borderBottomColor:"#E0EAFC",
  borderBottomWidth:1
},
});
