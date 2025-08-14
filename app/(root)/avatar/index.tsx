import ToRightArrowIcon from "@/assets/icons/Auth/To-Right-Arrow-Icon";
import { ToLeftArrowIcon } from "@/assets/icons/Excursions/ToLeftArrowIcon";
import Ring from "@/assets/icons/Home/Ring";
import { Images } from "@/constants";
import { getQuestions } from "@/redux/slices/AvatarQuestionsSlice";
import { AppDispatch, RootState } from "@/redux/store";
import { Answer, PersonalityDetails } from "@/types";
import { getAlphabetLetter } from "@/utils/Operations";
import { BlurView } from "expo-blur";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    ActivityIndicator,
    Image,
    ImageBackground,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";

export default function AvatarCreation() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const dispatch = useDispatch<AppDispatch>();
  const { questions, status } = useSelector(
    (state: RootState) => state.questions
  );
  const [selectedPersonalities, setSelectedPersonalities] = useState<
    PersonalityDetails[]
  >([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{
    [key: number]: Answer;
  }>({});
  const [isLoadingResults, setIsLoadingResults] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [dots, setDots] = useState("");

  useEffect(() => {
    if (isLoadingResults) {
      const interval = setInterval(() => {
        setDots((prev) => {
          if (prev.length >= 3) return "";
          return prev + ".";
        });
      }, 400);
      return () => clearInterval(interval);
    }
  }, [isLoadingResults]);

  useEffect(() => {
    dispatch(getQuestions());
  }, []);

  useEffect(() => {
    if (questions.length > 0) {
      setProgress((currentIndex + 1) / questions.length);
    }
  }, [currentIndex, questions]);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsLoadingResults(true);

      setTimeout(() => {
        setIsLoadingResults(false);
        setShowResults(true);
      }, 2000);
    }
  };

  const handleBack = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    } else {
      router.back();
    }
  };

  const handleAnswerSelect = (answer: Answer) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentIndex]: answer,
    }));

    setSelectedPersonalities((prev) => {
      const newArray = [...prev];
      newArray[currentIndex] = answer.PersonalityDetails;
      return newArray;
    });
  };

  const currentQuestion = questions[currentIndex];

  if (status !== "succeeded") {
    return <ActivityIndicator style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <ImageBackground
        source={Images.AvatarTobBackground}
        resizeMode="cover"
        style={{ height: 154, width: "100%" }}
      >
        <View
          style={{
            marginTop: 53,
            marginBottom: 18,
            marginHorizontal: 24,
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <View>
            <TouchableOpacity
              onPress={handleBack}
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
            <Text style={{ fontSize: 16, fontWeight: 500, color: "white" }}>
              Powered by AI
            </Text>
          </View>
          <View>
            <TouchableOpacity
              style={{
                width: 48,
                height: 48,
                padding: 6,
                borderRadius: 200,
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
              }}
              onPress={() => router.replace("/(auth)/signin")}
              activeOpacity={0.8}
            >
              <BlurView
                intensity={23.1}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Ring />
              <View
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 200,
                  backgroundColor: "#F68924",
                  position: "absolute",
                  borderWidth: 1,
                  borderColor: "white",
                  top: 14,
                  right: 12,
                }}
              ></View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={styles.progressBarContainer}>
          <View style={[styles.progressTrack]}>
            <LinearGradient
              colors={["#f68a26", "#fffefe"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.progressFill, { width: `${progress * 100}%` }]}
            />
          </View>
        </View>
      </ImageBackground>
      {showResults ? (
        <View style={styles.resultsContainer}>
          <Text style={styles.resultsTitle}>
            Drumroll, please... You’re officially a
          </Text>
          <Text style={styles.resultsDescription}>The Family Ambassador</Text>
          <ImageBackground
            source={Images.ResultsImage}
            resizeMode="contain"
            style={{
              height: 523,
              width: 327,
              flex: 1,
              alignItems: "center",
              justifyContent: "flex-end",
              paddingBottom: 170,
            }}
          >
            <TouchableOpacity
              onPress={() => router.replace("/(root)/(tabs)/excursions")}
              activeOpacity={0.8}
              style={styles.GoToExcursions}
            >
              <BlurView
                intensity={23.1}
                tint="light"
                style={StyleSheet.absoluteFill}
              />
              <Text style={{ fontWeight: 500, fontSize: 18, color: "white" }}>
                Explore Your Excursions
              </Text>
            </TouchableOpacity>
          </ImageBackground>
        </View>
      ) : isLoadingResults ? (
        <View style={styles.loadingContainer}>
          <View style={{ marginTop: 138, alignSelf: "center" }}>
            <Image source={Images.LoadingAavatar} />
          </View>
          <View style={{ marginTop: 24 }}>
            <Text style={styles.loadingText}>Almost there! Your travel</Text>
            <Text style={styles.loadingText}>
              {" "}
              personality is packing its bags {dots}
            </Text>
            <Text style={styles.loadingText}> 🎒💫</Text>
          </View>
        </View>
      ) : (
        <View style={{ flex: 1 }}>
          <View style={{ marginTop: 36, alignSelf: "center" }}>
            <Image source={Images.AvatarPhotoProcess} />
          </View>

          <View style={{ marginHorizontal: 24, flex: 1 }}>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                marginBottom: 20,
                gap: 4,
              }}
            >
              <Text style={styles.question}>{currentIndex + 1}.</Text>
              <Text style={styles.question}>
                {currentQuestion?.question || "No question available"}
              </Text>
            </View>

            {currentQuestion?.answer?.map((answer, index) => (
              <TouchableOpacity
                key={answer.id}
                style={[
                  styles.answerButton,
                  selectedAnswers[currentIndex]?.id === answer.id &&
                    styles.selectedAnswerButton,
                ]}
                onPress={() => handleAnswerSelect(answer)}
              >
                <Text
                  style={[
                    styles.answerText,
                    selectedAnswers[currentIndex]?.id === answer.id &&
                      styles.selectedAnswerText,
                  ]}
                >
                  {getAlphabetLetter(index)}. {answer.answer}
                </Text>
              </TouchableOpacity>
            ))}

            {currentIndex < questions.length && (
              <TouchableOpacity
                style={[
                  styles.nextButton,
                  !selectedAnswers[currentIndex] && styles.disabledButton,
                ]}
                onPress={handleNext}
                disabled={!selectedAnswers[currentIndex]}
              >
                <Text style={styles.nextText}>Next</Text>
                <ToRightArrowIcon />
              </TouchableOpacity>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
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
  progressBarContainer: {
    width: "100%",
    paddingHorizontal: 24,
  },
  progressTrack: {
    height: 4,
    width: "100%",
    backgroundColor: "#eee",
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  question: {
    fontSize: 24,
    marginTop: 32,
    fontWeight: 600,
  },
  answerButton: {
    width: "100%",
    height: 48,
    paddingHorizontal: 16,
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#E0EAFC",
    borderRadius: 8,
    marginTop: 24,
  },
  selectedAnswerButton: {
    backgroundColor: "#2f51a1",
    borderColor: "#2f51a1",
  },
  selectedAnswerText: {
    color: "white",
  },
  disabledButton: {
    backgroundColor: "#cccccc",
    opacity: 0.6,
  },
  answerText: {
    fontSize: 16,
    fontWeight: 500,
  },
  nextButton: {
    width: 169,
    height: 54,
    backgroundColor: "#2F51A1",
    padding: 10,
    borderRadius: 12,
    alignItems: "center",
    marginTop: "auto",
    marginBottom: 30,
    gap: 8,
    flexDirection: "row",
    justifyContent: "center",
    alignSelf: "flex-end",
  },
  nextText: {
    color: "#fff",
    fontWeight: 500,
    fontSize: 18,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "white",
  },
  loadingText: {
    fontSize: 20,
    fontWeight: 600,
    color: "black",
    textAlign: "center",
  },
  resultsContainer: {
    flex: 1,
    marginTop: 19,
    backgroundColor: "white",
    alignItems: "center",
  },
  resultsTitle: {
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 5,
    color: "black",
  },
  resultsDescription: {
    fontSize: 24,
    fontWeight: 700,
    marginBottom: 20,
    color: "#2F51A1",
  },
  GoToExcursions: {
    width: 255,
    height: 59,
    borderRadius: 12,
    overflow: "hidden",
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderWidth: 1,
    borderColor: "white",
  },
});
