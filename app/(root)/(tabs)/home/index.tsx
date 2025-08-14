import { ScrollView, View } from "react-native";
import React, { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { SigninStyles } from "@/constants/Styles";
import TabsHeader from "@/components/Tabs/TabsHeader";
import PackagesForYou from "@/components/Tabs/Home/PackagesForYou";
import TopExcursions from "@/components/Tabs/Home/TopExcursions";
import VibeSection from "@/components/Tabs/Home/VibeSection";
import PolicySection from "@/components/Tabs/Home/PolicySection";
import AvatarCreation from "@/components/Tabs/Home/AvatarCreation";
import FeaturedExcursions from "@/components/Tabs/Home/FeaturedExcursions";
import { AppDispatch, RootState } from "@/redux/store";
import { clearFeaturedExcursions, getFeaturedExcursions } from "@/redux/slices/FeaturedExcursionsSlice";
import { clearExcursions, getExcursions } from "@/redux/slices/ExcursionsSlice";
import { clearPackages, getPackages } from "@/redux/slices/PackagesSlice";
import { getFeelings } from "@/redux/slices/VibesSlice";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t ,i18n} = useTranslation();
  console.log(i18n.language);
  
  const dispatch = useDispatch<AppDispatch>();
  const { user } = useSelector((state: RootState) => state.auth);
  const isMounted = useRef(true);

  const tourOperatorCode =
    user?.Family?.FamilyMembers?.find(
      (member) => member.mus_number.toString() === user?.mus_number
    )?.TourOperator || "CAPP";

  useEffect(() => {
    const fetchDataSequentially = async () => {
      if (!isMounted.current) return;

      try {

        dispatch(clearFeaturedExcursions());
        dispatch(clearExcursions());
        dispatch(clearPackages());


        await dispatch(getFeelings()).unwrap();
        await dispatch(getPackages({ page: 1 })).unwrap();
        await dispatch(getExcursions({ page: 1, TourOperatorCode: tourOperatorCode })).unwrap();
        await dispatch(getFeaturedExcursions({ page: 1, TourOperatorCode: tourOperatorCode })).unwrap();
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchDataSequentially();

    return () => {
      isMounted.current = false;
    };
  }, [dispatch, tourOperatorCode]);
  return (
    <TabsHeader>
      <View
        style={{
          flex: 1,
          backgroundColor: "white",
          borderTopLeftRadius: 24,
          borderTopRightRadius: 24,
          paddingTop: 15,
        }}
      >
        <ScrollView contentContainerStyle={SigninStyles.scrollArea}>
          <View>
            <PolicySection />
            <View style={{ marginLeft: 20 }}>
              {/* vibes section */}
              <VibeSection />
              {/* Recomnd section */}
              <AvatarCreation />
              {/* Recomnd section */}
              {/* <RecommendedAvatars /> */}
              {/* Top Excursions section */}
              <TopExcursions />
              {/* Featured excursions */}
              <FeaturedExcursions />
              {/* Packages for you */}
              <PackagesForYou />
            </View>
          </View>
        </ScrollView>
      </View>
    </TabsHeader>
  );
}
