import { Image, ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { Images } from '@/constants'
import { BlurView } from 'expo-blur'
import { ToLeftArrowIcon } from '@/assets/icons/Excursions/ToLeftArrowIcon'
import { router } from 'expo-router'
import Ring from '@/assets/icons/Home/Ring'
import { RatingStar } from '@/assets/icons/Home/RatingStar'
import PlusIcon from '@/assets/icons/Excursions/PlusIcon'
import PersonIcon from '@/assets/icons/Excursions/PersonIcon'
import ArrowToTopIcon from '@/assets/icons/Excursions/ArrowToTop'
import { Controller, useForm } from 'react-hook-form'
import ArrowDownIcon from '@/assets/icons/Excursions/ArrowToDown'
import CheckedIcon from '@/assets/icons/Excursions/CheckedIcon'
import HotelIcon from '@/assets/icons/Excursions/HotelIcon'
import { LocationExcursionsIcon } from '@/assets/icons/Home/LocationExcursionsIcon'
import DatePickerField from '@/components/Auth/DatePickerField'
import TimePickerField from '@/components/Tabs/Excursions/TimePicker'
import ShoppingCartIcon from '@/assets/icons/Home/ShoppingCart'

interface Passenger {
    id: number,
    name: string,
    count: number,
    selected: boolean
}

interface FormData {
    passengers: Passenger[]
}

interface GuestFormData {
    id: number;
    firstName: string;
    lastName: string;
    age: string;
    hotel: string;
}

export default function Reservation() {
    const [isPassengersOpen, setIsPassengersOpen] = useState(false);
    const hotels = ['Sheraton', 'Marriott', 'Hilton', 'Four Seasons', 'Ritz Carlton'];
    const personalhotels = ['Sheraton', 'Marriott', 'Hilton', 'Four Seasons', 'Ritz Carlton'];
    const cities = ['Cairo', 'Giza', 'Helwan'];
    const [isPersonalHotelDropdownOpen, setIsPersonalHotelDropdownOpen] = useState(false);
    const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);
    const [selectedPersonalHotel, setSelectedPersonalHotel] = useState('Sheraton');
    const [selectedCity, setSelectedCity] = useState('Cairo');
    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date());
    const [guestForms, setGuestForms] = useState<GuestFormData[]>([]);
    const [isHotelDropdownOpen, setIsHotelDropdownOpen] = useState<number | null>(null);

    const { control, handleSubmit, watch, setValue } = useForm<FormData>({
        defaultValues: {
            passengers: [
                { id: 1, name: 'Peter', count: 1, selected: true },
                { id: 2, name: 'Mazen', count: 1, selected: true },
                { id: 3, name: 'Fredi', count: 1, selected: true }
            ]
        }
    });

    const addGuestForm = () => {
        const newGuest: GuestFormData = {
            id: Date.now(),
            firstName: '',
            lastName: '',
            age: '',
            hotel: 'Sheraton',
        };
        setGuestForms([...guestForms, newGuest]);
    };

    const removeGuestForm = (id: number) => {
        setGuestForms(guestForms.filter(guest => guest.id !== id));
    };

    const updateGuestForm = (id: number, field: keyof GuestFormData, value: string) => {
        setGuestForms(guestForms.map(guest =>
            guest.id === id ? { ...guest, [field]: value } : guest
        ));
    };

    const toggleHotelDropdown = (id: number) => {
        setIsHotelDropdownOpen(isHotelDropdownOpen === id ? null : id);
    };

    const selectHotel = (id: number, hotel: string) => {
        updateGuestForm(id, 'hotel', hotel);
        setIsHotelDropdownOpen(null);
    };

    const passengers = watch("passengers");
    const selectedPassengersCount = passengers.filter(p => p.selected).length;

    const togglePassengerSelection = (id: number) => {
        const updatedPassengers = passengers.map(passenger =>
            passenger.id === id ?
                { ...passenger, selected: !passenger.selected }
                :
                passenger
        );
        setValue('passengers', updatedPassengers);
    };

    const onSubmit = (data: FormData) => {
        
    };


    return (
        <View style={styles.container}>
            <ImageBackground
                source={Images.mainbg}
                resizeMode='cover'
                style={styles.headerBackground}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContainer}
                    keyboardShouldPersistTaps="handled"
                    onScroll={() => {
                        setIsHotelDropdownOpen(null);
                        setIsPassengersOpen(false);
                        setIsCityDropdownOpen(false);
                        setIsPersonalHotelDropdownOpen(false);
                    }}
                    scrollEventThrottle={16}
                >
                    <View style={styles.headerContent}>
                        <View>
                            <TouchableOpacity
                                onPress={() => router.back()}
                                activeOpacity={0.8}
                                style={styles.backButton}
                            >
                                <BlurView intensity={23.1} tint="light" style={StyleSheet.absoluteFill} />
                                <ToLeftArrowIcon />
                            </TouchableOpacity>
                        </View>
                        <View>
                            <Text style={styles.headerTitle}>Reservation</Text>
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
                    <View style={{ backgroundColor: "white", borderTopRightRadius: 32, borderTopLeftRadius: 32 }}>
                        <View style={styles.imageGalleryContainer}>
                            <Image
                                source={Images.ReservationCover}
                                style={styles.mainImage}
                            />
                            <View style={styles.thumbnailContainer}>
                                {[1, 2, 3, 4, 5, 6].map((item) => (
                                    <Image
                                        key={item}
                                        source={Images.reservationAnimation}
                                    />
                                ))}
                            </View>
                        </View>

                        <View style={styles.contentContainer}>
                            <View style={styles.titleContainer}>
                                <Text style={styles.excursionTitle}>Dahab Getaway</Text>
                            </View>
                            <View style={styles.ratingReviewsContainer}>
                                <View style={styles.ratingContainer}>
                                    <RatingStar />
                                    <Text style={styles.ratingText}>4.1</Text>
                                </View>
                                <View>
                                    <Text style={styles.reviewsText}>678 Reviews</Text>
                                </View>
                            </View>
                            <View>
                                <Text style={styles.descriptionText}>
                                    The place includes independent rooms, fitting around 15 people, while the whole space can hold a capacity of 120 persons. In addition to that, AlMaqar also provides lecture halls along with conference rooms.
                                </Text>
                            </View>
                        </View>

                        <View style={styles.sectionContainer}>
                            <View style={styles.sectionHeader}>
                                <Text style={styles.sectionTitle}>Passengers</Text>
                                <TouchableOpacity
                                    style={styles.addGuestButton}
                                    onPress={addGuestForm}
                                >
                                    <PlusIcon color={"#2F51A1"} />
                                    <Text style={styles.addGuestButtonText}>Add Guest</Text>
                                </TouchableOpacity>
                            </View>

                            <Controller
                                control={control}
                                name="passengers"
                                render={({ field: { value } }) => (
                                    <View>
                                        <TouchableOpacity
                                            style={styles.passengersDropdown}
                                            onPress={() => setIsPassengersOpen(!isPassengersOpen)}
                                        >
                                            <View style={styles.passengersDropdownContent}>
                                                <PersonIcon />
                                                <Text style={styles.passengersCountText}>
                                                    {selectedPassengersCount} Passengers
                                                </Text>
                                            </View>
                                            <View>
                                                {isPassengersOpen ? <ArrowToTopIcon /> : <ArrowDownIcon />}
                                            </View>
                                        </TouchableOpacity>

                                        {isPassengersOpen && (
                                            <View style={styles.passengersList}>
                                                {value.map((passenger) => (
                                                    <View key={passenger.id} style={styles.passengerItemContainer}>
                                                        <Text style={styles.passengerName}>{passenger.name}</Text>
                                                        <TouchableOpacity
                                                            style={styles.passengerItem}
                                                            onPress={() => togglePassengerSelection(passenger.id)}
                                                        >
                                                            <View style={styles.checkboxContainer}>
                                                                {passenger.selected ? (
                                                                    <CheckedIcon />
                                                                ) : (
                                                                    <View style={styles.checkbox} />
                                                                )}
                                                            </View>
                                                        </TouchableOpacity>
                                                    </View>
                                                ))}
                                            </View>
                                        )}
                                    </View>
                                )}
                            />

                            {guestForms.map((guest) => (
                                <View key={guest.id} style={styles.guestFormContainer}>
                                    <View style={styles.guestFormHeader}>
                                        <View style={styles.guestTitleContainer}>
                                            <PlusIcon color={"#1E1E1E"} />
                                            <Text style={styles.guestTitle}>Guest</Text>
                                        </View>
                                        <TouchableOpacity onPress={() => removeGuestForm(guest.id)}>
                                            <Text style={styles.removeGuestText}>Remove</Text>
                                        </TouchableOpacity>
                                    </View>

                                    <View style={styles.nameInputsContainer}>
                                        <View style={styles.nameInputWrapper}>
                                            <Text style={styles.inputLabel}>First Name</Text>
                                            <TextInput
                                                value={guest.firstName}
                                                onChangeText={(text) => updateGuestForm(guest.id, 'firstName', text)}
                                                style={styles.textInput}
                                            />
                                        </View>
                                        <View style={styles.nameInputWrapper}>
                                            <Text style={styles.inputLabel}>Last Name</Text>
                                            <TextInput
                                                value={guest.lastName}
                                                onChangeText={(text) => updateGuestForm(guest.id, 'lastName', text)}
                                                style={styles.textInput}
                                            />
                                        </View>
                                    </View>

                                    <View style={styles.hotelInputContainer}>
                                        <Text style={styles.inputLabel}>Hotel</Text>
                                        <TouchableOpacity
                                            style={styles.hotelSelect}
                                            onPress={() => toggleHotelDropdown(guest.id)}
                                        >
                                            <View style={styles.hotelSelectContent}>
                                                <HotelIcon />
                                                <Text style={styles.hotelSelectText}>{guest.hotel}</Text>
                                            </View>
                                            {isHotelDropdownOpen === guest.id ? <ArrowToTopIcon /> : <ArrowDownIcon />}
                                        </TouchableOpacity>

                                        {isHotelDropdownOpen === guest.id && (
                                            <View style={styles.hotelDropdown}>
                                                {hotels.map((hotel) => (
                                                    <TouchableOpacity
                                                        key={hotel}
                                                        style={styles.hotelOption}
                                                        onPress={() => selectHotel(guest.id, hotel)}
                                                    >
                                                        <Text style={styles.hotelOptionText}>{hotel}</Text>
                                                    </TouchableOpacity>
                                                ))}
                                            </View>
                                        )}
                                    </View>

                                    <View style={styles.ageInputContainer}>
                                        <Text style={styles.inputLabel}>Age</Text>
                                        <TextInput
                                            value={guest.age}
                                            onChangeText={(text) => updateGuestForm(guest.id, 'age', text)}
                                            keyboardType='numeric'
                                            style={[styles.textInput, styles.ageInput]}
                                        />
                                    </View>
                                </View>
                            ))}

                            <View style={styles.personalInfoContainer}>
                                <Text style={styles.sectionTitle}>Personal</Text>

                                <View style={styles.inputContainer}>
                                    <Text style={styles.inputLabel}>Hotel</Text>
                                    <TouchableOpacity
                                        style={styles.hotelSelect}
                                        onPress={() => setIsPersonalHotelDropdownOpen(!isPersonalHotelDropdownOpen)}
                                    >
                                        <View style={styles.hotelSelectContent}>
                                            <HotelIcon />
                                            <Text style={styles.hotelSelectText}>{selectedPersonalHotel}</Text>
                                        </View>
                                        {isPersonalHotelDropdownOpen ? <ArrowToTopIcon /> : <ArrowDownIcon />}
                                    </TouchableOpacity>

                                    {isPersonalHotelDropdownOpen && (
                                        <View style={styles.hotelDropdown}>
                                            {personalhotels.map((hotel) => (
                                                <TouchableOpacity
                                                    key={hotel}
                                                    style={styles.hotelOption}
                                                    onPress={() => {
                                                        setSelectedPersonalHotel(hotel);
                                                        setIsPersonalHotelDropdownOpen(false);
                                                    }}
                                                >
                                                    <Text style={styles.hotelOptionText}>{hotel}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>

                                <View style={styles.inputContainer}>
                                    <Text style={styles.inputLabel}>City</Text>
                                    <TouchableOpacity
                                        style={styles.hotelSelect}
                                        onPress={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                                    >
                                        <View style={styles.hotelSelectContent}>
                                            <LocationExcursionsIcon />
                                            <Text style={styles.hotelSelectText}>{selectedCity}</Text>
                                        </View>
                                        {isCityDropdownOpen ? <ArrowToTopIcon /> : <ArrowDownIcon />}
                                    </TouchableOpacity>

                                    {isCityDropdownOpen && (
                                        <View style={styles.hotelDropdown}>
                                            {cities.map((city) => (
                                                <TouchableOpacity
                                                    key={city}
                                                    style={styles.hotelOption}
                                                    onPress={() => {
                                                        setSelectedCity(city);
                                                        setIsCityDropdownOpen(false);
                                                    }}
                                                >
                                                    <Text style={styles.hotelOptionText}>{city}</Text>
                                                </TouchableOpacity>
                                            ))}
                                        </View>
                                    )}
                                </View>

                                <View style={styles.dateTimeContainer}>
                                    <View style={styles.datePickerWrapper}>
                                        <DatePickerField
                                            value={date}
                                            onChange={(newDate) => setDate(newDate)}
                                            label="Date"
                                        />
                                    </View>
                                    <View style={styles.timePickerWrapper}>
                                        <TimePickerField
                                            value={time}
                                            onChange={(newTime) => setTime(newTime)}
                                            label="Time"
                                        />
                                    </View>
                                </View>
                            </View>

                            <View style={styles.bookingInfoContainer}>
                                <Text style={styles.bookingInfoTitle}>Booking Info</Text>
                                <Text style={styles.priceText}>Price: $429.84</Text>
                            </View>

                            <TouchableOpacity
                                style={styles.addToCartButton}
                            >
                                <ShoppingCartIcon color='#ffffff' />
                                <Text style={styles.addToCartButtonText}>Add to cart</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </ScrollView>
            </ImageBackground>
        </View >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white'
    },
    scrollContainer: {
        flexGrow: 1,
    },
    headerBackground: {
        flex: 1
    },
    headerContent: {
        marginTop: 53,
        marginBottom: 29,
        marginHorizontal: 24,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between"
    },
    backButton: {
        width: 48,
        height: 48,
        overflow: "hidden",
        borderRadius: 500,
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: "500",
        color: "white"
    },
    notificationButton: {
        width: 48,
        height: 48,
        padding: 6,
        borderRadius: 200,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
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
        right: 12
    },
    imageGalleryContainer: {
        width: "100%",
        padding: 23,
        borderTopRightRadius: 32,
        borderTopLeftRadius: 32,
    },
    mainImage: {
        alignSelf: "center",
        marginBottom: 8
    },
    thumbnailContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 5,
        gap: 8
    },
    contentContainer: {
        paddingHorizontal: 23
    },
    titleContainer: {
        marginBottom: 8
    },
    excursionTitle: {
        fontSize: 20,
        fontWeight: "600"
    },
    ratingReviewsContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: 16,
        marginBottom: 16
    },
    ratingContainer: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        gap: 3
    },
    ratingText: {
        fontSize: 12,
        fontWeight: "400"
    },
    reviewsText: {
        fontSize: 12,
        fontWeight: "400",
        textDecorationLine: "underline"
    },
    descriptionText: {
        fontSize: 14,
        fontWeight: "400"
    },
    sectionContainer: {
        paddingHorizontal: 23,
        marginVertical: 16
    },
    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: "600"
    },
    addGuestButton: {
        height: 40,
        width: 121,
        borderRadius: 12,
        backgroundColor: "#EAEEF6",
        gap: 6,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center"
    },
    addGuestButtonText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#2F51A1"
    },
    passengersDropdown: {
        width: 346,
        padding: 12,
        height: 48,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#E0E5F1",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: "auto",
        marginBottom: 16
    },
    passengersDropdownContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 16
    },
    passengersCountText: {
        fontWeight: "400",
        fontSize: 16,
        color: "#61646B"
    },
    passengersList: {
        width: 346,
        padding: 12,
        height: "auto",
        justifyContent: "space-between",
        alignItems: "center",
        marginHorizontal: "auto",
        backgroundColor: 'white',
        paddingHorizontal: 12,
    },
    passengerItemContainer: {
        width: 346,
        padding: 12,
        height: 48,
        borderBottomColor: "#E0E5F1",
        borderBottomWidth: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    passengerName: {
        fontSize: 16,
        fontWeight: "400",
        color: "#3F3F3F"
    },
    passengerItem: {
        paddingVertical: 12,
    },
    checkboxContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
        width: 20,
        height: 20,
    },
    checkbox: {
        width: 20,
        height: 20,
        borderRadius: 200,
        borderWidth: 1,
        borderColor: '#10AB98',
    },
    guestFormContainer: {
        width: 350,
        height: "auto",
        borderRadius: 16,
        padding: 16,
        borderWidth: 1,
        borderColor: "#E0EAFC",
        gap: 10,
        marginHorizontal: "auto",
        marginBottom: 24
    },
    guestFormHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    guestTitleContainer: {
        gap: 6,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-start"
    },
    guestTitle: {
        fontSize: 20,
        fontWeight: "500",
        color: "#1E1E1E"
    },
    removeGuestText: {
        color: "red"
    },
    nameInputsContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    nameInputWrapper: {
        flex: 1,
        marginRight: 8
    },
    inputLabel: {
        marginBottom: 8,
        fontWeight: "500",
        fontSize: 14
    },
    textInput: {
        height: 48,
        borderWidth: 1,
        borderColor: "#E0EAFC",
        borderRadius: 12,
        paddingHorizontal: 12
    },
    hotelInputContainer: {
        justifyContent: "space-between",
        alignItems: "flex-start"
    },
    hotelSelect: {
        height: 48,
        borderWidth: 1,
        borderColor: "#E0EAFC",
        borderRadius: 12,
        width: "100%",
        padding: 12,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    hotelSelectContent: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        justifyContent: "flex-start"
    },
    hotelSelectText: {
        fontWeight: "400",
        fontSize: 16
    },
    hotelDropdown: {
        width: "100%",
        backgroundColor: 'white',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#E0EAFC',
        marginTop: 4,
        paddingVertical: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
        zIndex: 10,
    },
    hotelOption: {
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    hotelOptionText: {
        fontSize: 16,
        color: '#3F3F3F',
    },
    ageInputContainer: {
        width: "100%"
    },
    ageInput: {
        width: "100%"
    },
    personalInfoContainer: {
        width: 350,
        height: "auto",
        gap: 10,
        marginHorizontal: "auto",
        marginBottom: 32
    },
    inputContainer: {
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 10
    },
    dateTimeContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    datePickerWrapper: {
        width: 151
    },
    timePickerWrapper: {
        width: 151
    },
    bookingInfoContainer: {
        marginBottom: 32
    },
    bookingInfoTitle: {
        fontWeight: "600",
        fontSize: 20,
        marginBottom: 8
    },
    priceText: {
        fontWeight: "600",
        fontSize: 24,
        color: "#F68924"
    },
    addToCartButton: {
        width: 350,
        margin: "auto",
        height: 54,
        gap: 8,
        borderRadius: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#2F51A1"
    },
    addToCartButtonText: {
        fontWeight: "500",
        fontSize: 18,
        color: "white"
    }
});