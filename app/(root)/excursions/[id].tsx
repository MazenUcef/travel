import { Cloud } from "@/assets/icons/Excursions/Cloud";
import { Location } from "@/assets/icons/Excursions/Location";
import { ShareIcon } from "@/assets/icons/Excursions/ShareIcon";
import { Snorclling } from "@/assets/icons/Excursions/Snorclling";
import { ToLeftArrowIcon } from "@/assets/icons/Excursions/ToLeftArrowIcon";
import { HeartTransparent } from "@/assets/icons/Home/HeartTransparent";
import PackagesForYou from "@/components/Tabs/Excursions/PackagesForYou";
import ReviewsComponent from "@/components/Tabs/Excursions/ReviewsComponent";
import { ExcirsionByIdSkeleton } from "@/components/Tabs/Home/ExcirsionByIdSkeleton";
import { Images, VibesImages } from "@/constants";
import { getExcursionById } from "@/redux/slices/ExcursionByIdSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { ExcursionAmenity } from "@/types";
import { BlurView } from "expo-blur";
import { router, useLocalSearchParams, useNavigation } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import RenderHTML from "react-native-render-html";
import { useDispatch, useSelector } from "react-redux";

const tabs = [
  "Description",
  "Inclusion & Exclusion",
  "Itinerary",
  "What to bring?",
  "Policies",
  "Reviews",
] as const;

export default function ExcurionDetailsScreen() {
  const { id } = useLocalSearchParams();
  const { user } = useSelector((state: RootState) => state.auth);

  const navigation = useNavigation();
  const dispatch = useDispatch<AppDispatch>();
  const {
    data: excursion,
    status,
    error,
  } = useSelector((state: RootState) => state.excursionById);

  useEffect(() => {
    const excursionId = Array.isArray(id) ? parseInt(id[0]) : parseInt(id);
    if (!isNaN(excursionId)) {
      dispatch(getExcursionById(excursionId));
    }
  }, [id, dispatch]);

  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    navigation.setOptions({
      headerShown: false,
    });
  }, [navigation]);

  const renderAmenitiesForYouItem = ({ item }: { item: ExcursionAmenity }) => (
    <View key={item.id} style={styles.amenityItem}>
      <View style={styles.amenityContent}>
        <Image
          style={{ width: 32, height: 32 }}
          source={item.icon ? { uri: String(item.icon) } : Images.Parashuting}
        />
        <Text style={styles.amenityText}>{item.title}</Text>
      </View>
    </View>
  );

  if (status === "loading") return <ExcirsionByIdSkeleton />;
  const MAX_VISIBLE_IMAGES = 3;
  const visibleImages = excursion?.images.slice(0, MAX_VISIBLE_IMAGES);
  const remainingCount = excursion?.images
    ? excursion.images.length - MAX_VISIBLE_IMAGES
    : 0;
  return (
    <View style={styles.container}>
      <ScrollView>
        <View>
          <ImageBackground
            source={
              excursion?.coverImage
                ? { uri: String(excursion.coverImage) }
                : Images.SeaView
            }
            style={styles.imageBackground}
            resizeMode="cover"
          >
            <View style={styles.headerContainer}>
              <View style={styles.headerButtons}>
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

                <View style={styles.rightButtons}>
                  <View style={styles.iconButtonWrapper}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.iconButton}
                    >
                      <BlurView
                        intensity={6.43}
                        tint="light"
                        style={StyleSheet.absoluteFill}
                      />
                      <ShareIcon />
                    </TouchableOpacity>
                  </View>
                  <View style={styles.iconButtonWrapper}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={styles.iconButton}
                    >
                      <BlurView
                        intensity={6.43}
                        tint="light"
                        style={StyleSheet.absoluteFill}
                      />
                      <HeartTransparent />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>

              <View style={styles.thumbnailContainer}>
                <TouchableOpacity style={styles.thumbnailButton}>
                  <BlurView
                    intensity={23.1}
                    tint="light"
                    style={StyleSheet.absoluteFill}
                  />

                  <View style={styles.thumbnailImagesContainer}>
                    {visibleImages?.map((image, index) => (
                      <View
                        key={image.id}
                        style={[
                          styles.thumbnailImageWrapper,
                          index === MAX_VISIBLE_IMAGES - 1 &&
                          remainingCount > 0 &&
                          styles.lastThumbnail,
                        ]}
                      >
                        <Image
                          source={{ uri: String(image.link) }}
                          style={styles.thumbnailImage}
                          resizeMode="cover"
                        />
                        {index === MAX_VISIBLE_IMAGES - 1 &&
                          remainingCount > 0 && (
                            <View style={styles.remainingCountOverlay}>
                              <Text style={styles.remainingCountText}>
                                +{remainingCount}
                              </Text>
                            </View>
                          )}
                      </View>
                    ))}
                  </View>
                </TouchableOpacity>
              </View>

              <View style={styles.infoCard}>
                <View style={styles.infoHeader}>
                  <View>
                    <View style={styles.titleContainer}>
                      <Text
                        numberOfLines={1}
                        ellipsizeMode="tail"
                        style={styles.titleText}
                      >
                        {excursion?.name?.english}
                      </Text>
                    </View>
                    <View style={styles.activityContainer}>
                      <Snorclling />
                      <Text style={styles.activityText}>
                        {excursion?.ActivityTypeDetails.name}
                      </Text>
                    </View>
                  </View>
                  <View>
                    <View style={styles.priceContainer}>
                      <Text style={styles.priceLabel}>From</Text>
                      <Text style={styles.priceValue}>$300</Text>
                    </View>
                    <View>
                      <Text style={styles.ageText}>Age 15-50</Text>
                    </View>
                  </View>
                </View>

                <View style={styles.infoFooter}>
                  <View>
                    <Image
                      style={{ width: 100, height: 100 }}
                      source={
                        excursion?.Feelings?.[0]?.icon
                          ? { uri: String(excursion.Feelings[0].icon) }
                          : VibesImages.Energized
                      }
                    />
                  </View>
                  <View style={styles.locationWeatherContainer}>
                    <View style={styles.locationCard}>
                      <View style={{ alignSelf: "flex-end" }}>
                        <Location />
                      </View>
                      <Text style={styles.locationText}>
                        {excursion?.region_name}
                      </Text>
                    </View>
                    <View style={styles.weatherCard}>
                      <View style={{ alignSelf: "flex-end" }}>
                        <Cloud />
                      </View>
                      <Text style={styles.weatherText}>14°C</Text>
                    </View>
                  </View>
                </View>
              </View>
            </View>
          </ImageBackground>
        </View>

        <View style={styles.descriptionContainer}>
          <RenderHTML
            contentWidth={346}
            source={{ html: excursion?.description?.english || "" }}
            baseStyle={styles.contentText}
          />
        </View>

        <View style={styles.amenitiesContainer}>
          <Text style={styles.sectionTitle}>Amenities</Text>
          <View style={styles.amenitiesList}>
            <FlatList
              data={excursion?.Amenities}
              renderItem={renderAmenitiesForYouItem}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
            />
          </View>
        </View>

        <View style={styles.tabsContainer}>
          <FlatList
            horizontal
            data={tabs as readonly string[]}
            keyExtractor={(item) => item}
            showsHorizontalScrollIndicator={false}
            style={styles.tabBar}
            contentContainerStyle={{ paddingHorizontal: 10 }}
            renderItem={({ item, index }) => (
              <TouchableOpacity>
                <View style={styles.tab}>
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === index && styles.activeTab,
                    ]}
                  >
                    {item}
                  </Text>
                  {activeTab === index && <View style={styles.underline} />}
                </View>
              </TouchableOpacity>
            )}
          />

          <ScrollView
            scrollEventThrottle={16}
            contentContainerStyle={{ paddingLeft: 16, paddingTop: 10 }}
          >
            {tabs.map((tab, index) => (
              <View key={tab} style={{ marginBottom: 40 }}>
                <Text style={styles.sectionTitles}>{tab}</Text>
                {tab === "Description" && (
                  <RenderHTML
                    contentWidth={346}
                    source={{ html: excursion?.description?.english || "" }}
                    baseStyle={styles.contentText}
                  />
                )}

                {tab === "Inclusion & Exclusion" && (
                  <>
                    <RenderHTML
                      contentWidth={346}
                      source={{ html: excursion?.includes?.english || "" }}
                      baseStyle={styles.contentText}
                    />
                    <RenderHTML
                      contentWidth={346}
                      source={{ html: excursion?.exclusions?.english || "" }}
                      baseStyle={styles.contentText}
                    />
                  </>
                )}

                {tab === "Itinerary" &&
                  excursion?.itineraries.map((item, idx) => (
                    <View key={idx} style={styles.stepperItem}>
                      <View style={styles.timeline}>
                        <View
                          style={[
                            styles.iconWrapper,
                            {
                              backgroundColor: "#F68924",
                              borderColor: "white",
                            },
                          ]}
                        >
                          <Image
                            style={{ width: 16, height: 16 }}
                            source={
                              item.itineraryDetails.icon
                                ? { uri: String(item.itineraryDetails.icon) }
                                : Images.Parashuting
                            }
                          />
                        </View>
                        {idx !== excursion?.itineraries.length - 1 && (
                          <View style={styles.verticalLine} />
                        )}
                      </View>
                      <View style={styles.textContent}>
                        <Text style={styles.stepTitle}>{item.title}</Text>
                        <Text style={styles.stepSubtitle}>{item.duration}</Text>
                        <Text style={styles.stepSubtitle}>{item.details}</Text>
                      </View>
                    </View>
                  ))}

                {tab === "What to bring?" && (
                  <RenderHTML
                    contentWidth={346}
                    source={{ html: excursion?.whatToBring?.english || "" }}
                    baseStyle={styles.contentText}
                  />
                )}

                {tab === "Policies" && (
                  <RenderHTML
                    contentWidth={346}
                    source={{ html: excursion?.policies?.english || "" }}
                    baseStyle={styles.contentText}
                  />
                )}
                {tab === "Reviews" && <ReviewsComponent />}
              </View>
            ))}
          </ScrollView>
          <View style={{ paddingLeft: 16 }}>
            <PackagesForYou />
          </View>
        </View>
      </ScrollView>
      <View
        style={{
          height: 96,
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          paddingHorizontal: 24,
          paddingTop: 16,
          paddingBottom: 32,
        }}
      >
        <View>
          <Text style={{ color: "#8B8C8E", fontSize: 12, fontWeight: 400 }}>
            From
          </Text>
          <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
            <Text style={{ color: "#F68924", fontWeight: 700, fontSize: 32 }}>
              100$
            </Text>
            <Text style={{ fontSize: 11, fontWeight: 400, color: "#8B8C8E" }}>
              /person
            </Text>
          </View>
        </View>
        <TouchableOpacity
          onPress={() => router.push("/(root)/excursions/reservation")}
          style={{
            width: 166,
            height: 48,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: "#2F51A1",
          }}
        >
          <Text style={{ fontWeight: 500, fontSize: 14, color: "white" }}>
            Check Availability
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  imageBackground: {
    height: 400,
    width: "100%",
    marginBottom: 10,
    paddingTop: 59,
  },
  headerContainer: {
    marginHorizontal: 24,
  },
  headerButtons: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 22,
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
  rightButtons: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  iconButtonWrapper: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  iconButton: {
    width: 38.12,
    height: 38.12,
    overflow: "hidden",
    borderRadius: 63.54,
    borderWidth: 1,
    borderColor: "white",
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  thumbnailContainer: {
    marginBottom: 17,
  },
  thumbnailButton: {
    width: 49,
    height: 160,
    overflow: "hidden",
    borderRadius: 16,
    display: "flex",
    paddingHorizontal: 4,
    paddingVertical: 8,
    justifyContent: "space-between",
  },
  infoCard: {
    width: "100%",
    height: 204,
    overflow: "hidden",
    borderRadius: 24,
    display: "flex",
    paddingHorizontal: 20,
    paddingVertical: 14,
    justifyContent: "space-between",
    backgroundColor: "rgba(255, 255, 255, 0.85)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  infoHeader: {
    display: "flex",
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  titleContainer: {
    marginBottom: 14,
  },
  titleText: {
    fontWeight: "600",
    fontSize: 20,
    width: 200,
  },
  activityContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  activityText: {
    fontWeight: "400",
    fontSize: 16,
    color: "#686868",
  },
  priceContainer: {
    display: "flex",
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  priceLabel: {
    fontWeight: "400",
    fontSize: 16,
    color: "#686868",
    marginTop: 3,
  },
  priceValue: {
    fontWeight: "700",
    fontSize: 24,
    color: "#f68924",
  },
  ageText: {
    fontWeight: "400",
    fontSize: 14,
  },
  infoFooter: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexDirection: "row",
  },
  locationWeatherContainer: {
    display: "flex",
    gap: 20,
    alignItems: "center",
    flexDirection: "row",
  },
  locationCard: {
    height: 91,
    width: 91,
    borderRadius: 16,
    backgroundColor: "#FEF3E9",
    paddingVertical: 6,
    paddingHorizontal: 7,
    justifyContent: "space-between",
  },
  weatherCard: {
    height: 91,
    width: 91,
    borderRadius: 16,
    backgroundColor: "#e7f7f5",
    paddingVertical: 6,
    paddingHorizontal: 7,
    justifyContent: "space-between",
  },
  locationText: {
    fontWeight: "500",
    fontSize: 12,
  },
  weatherText: {
    fontWeight: "500",
    fontSize: 12,
  },
  descriptionContainer: {
    width: 346,
    alignSelf: "center",
    marginTop: 120,
    marginBottom: 16,
  },
  amenitiesContainer: {
    marginHorizontal: 24,
  },
  sectionTitle: {
    fontWeight: "600",
    fontSize: 18,
    marginBottom: 11,
  },
  amenitiesList: {
    marginBottom: 48,
  },
  amenityItem: {
    width: 70,
    height: 80,
    backgroundColor: "#f3f8fe",
    borderRadius: 12,
    marginRight: 16,
  },
  amenityContent: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    margin: "auto",
    gap: 6,
  },
  amenityText: {
    fontWeight: "400",
    fontSize: 10,
    color: "#2F51A1",
  },
  tabsContainer: {
    flex: 1,
    marginBottom: 20,
  },
  tabBar: {
    backgroundColor: "#fff",
    elevation: 4,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
  },
  tab: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    alignItems: "center",
  },
  tabText: {
    fontSize: 14,
    fontWeight: "400",
  },
  activeTab: {
    fontWeight: "bold",
  },
  underline: {
    height: 4,
    backgroundColor: "#2F51A1",
    width: "100%",
    position: "absolute",
    bottom: 0,
  },
  sectionTitles: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  contentText: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 22,
  },
  stepperItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 20,
  },
  timeline: {
    alignItems: "center",
    marginRight: 12,
    width: 40,
    // height: 100,
    position: "relative",
  },
  iconWrapper: {
    width: 32,
    height: 32,
    borderRadius: 200,
    borderWidth: 2,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 2,
  },
  icon: {
    width: 18,
    height: 18,
    resizeMode: "contain",
  },
  verticalLine: {
    position: "absolute",
    top: 23,
    width: 12,
    height: "100%",
    backgroundColor: "#0C3C85",
    zIndex: 1,
  },
  textContent: {
    flex: 1,
  },
  stepTitle: {
    fontWeight: "600",
    fontSize: 14,
    color: "#000",
    marginBottom: 4,
  },
  stepSubtitle: {
    fontSize: 13,
    color: "#666",
    width: 150,
  },
  thumbnailImagesContainer: {
    flexDirection: "row",
    width: "100%",
    height: "100%",
  },
  thumbnailImageWrapper: {
    flex: 1,
    marginRight: 2,
    overflow: "hidden",
  },
  lastThumbnail: {
    position: "relative",
  },
  thumbnailImage: {
    width: 40,
    height: 40,
  },
  remainingCountOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  remainingCountText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
});
