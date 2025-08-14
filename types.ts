import { TextInputProps } from "react-native";

declare module "expo-router" {
  export function useSegments(): string[];
}

export interface UserDetails {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  gender: string;
  dob: string;
  profilePicture: string | null;
  nationalityID: number;
  NationalID: string | null;
  location: string | null;
  rating: number;
  AppLanguage: string;
  AddressID?: number | null;
  feelingID?: number | null;
  emergencyUserProfileID?: number | null;
  addressDetails?: any | null;
}

export interface FamilyMember {
  id: number;
  userId?: number;
  familyID: number;
  mus_number: string;
  title: string;
  name: string;
  age: number;
  NationalityCode: string;
  Nationality: string;
  hotel: string;
  TourOperator: string;
  TourOperatorName: string;
  TvCustomerNumber?: string | null;
  DefaultGuide?: string;
  sur_name?: string;
  voucher_id?: string;
  familyMember?: {
    id: number;
    email: string;
    type: null;
    mus_number: string;
    familyID: number;
    active: boolean;
    roleDetails: {
      id: number;
      name: string;
    };
    userDetails: {
      id: number;
      firstName: string;
      lastName: string;
      mobileNumber: string;
      gender: string;
      location: null;
      NationalID: null;
      rating: number;
      AppLanguage: string;
      dob: string;
      nationalityID: number;
      profilePicture: string;
      AddressID: null;
      feelingID: null;
      emergencyUserProfileID: null;
      NationalityDetails: {
        id: number;
        name: string;
        Code: string;
      };
      addressDetails: null;
      emergencyUserProfileDetails: null;
    };
  };
}

export interface Family {
  id: number;
  voucher_id: number;
  sur_name: string;
  FamilyMembers: FamilyMember[];
}

export interface RoleDetails {
  id: number;
  name: string;
}

export interface User {
  id: number;
  email: string;
  active: boolean;
  type: string | null;
  mus_number: string;
  familyID: number;
  userDetails: UserDetails;
  Family: Family;
  roleDetails: RoleDetails;
}

export interface AuthState {
  user: User | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  isAuthenticated: boolean;
  token: string | null;
  familyMembers: FamilyMember[];
  selectedMember: FamilyMember | null;
}

export interface SignUpFormData {
  sur_name: string;
  voucher_id: string;
  firstName: string;
  lastName: string;
  nationalityID: number | null;
  email: string;
  gender: string;
  dob: Date | string;
  mobileNumber: string;
  password: string;
  confirmPassword: string;
  languages: number[];
  mus_number?: string;
}

export interface UserCredentials {
  email: string;
  password: string;
}

export interface UserRegistration extends UserCredentials {
  firstName: string;
  lastName: string;
  sur_name?: string;
  voucher_id?: string;
  mus_number?: string;
  mobileNumber: string;
  gender: string;
  dob: string;
  nationalityID: number;
  confirmPassword?: string;
  languages: number[];
}

export interface AuthResponse {
  accessToken: string;
  user?: User;
  createdUser?: User;
  message: string;
}

export interface FamilyResponse {
  family: FamilyMember[];
  message: string;
}

export interface Nationality {
  id: number;
  name: string;
  Code: string;
}

export interface Gender {
  gender: string;
}

export interface NationalitiesResponse {
  Nationalities: Nationality[];
  message: string;
  totalCount: number;
}

export interface InputFieldProps extends TextInputProps {
  label: string;
  icon?: any;
  secureTextEntry?: boolean;
  labelStyle?: string;
  containerStyle?: string;
  inputStyle?: string;
  iconStyle?: string;
  className?: string;
}

export type AllowedRoutes =
  | "/(auth)/signup"
  | "/(auth)/signin"
  | "/(auth)/forgetPassword"
  | "/(root)/(tabs)/home";

export type SigninFormData = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

export interface Review {
  id: number;
  comment: string;
  stars: number;
  ApprovedStatus: boolean | null;
  CartItemsID: number;
  Excursion_id: number;
  createdAt: string;
  createdBy: number;
  userDetails: UserDetails;
  CartItemDetails: CartItemDetails;
  ExcursionDetails: ExcursionDetails;
}

export interface UserDetails {
  id: number;
  email: string;
  type: string;
  mus_number: string | null;
  familyID: number | null;
  active: boolean;
  userDetails: UserProfile;
  roleDetails: RoleDetails;
}

export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  gender: string;
  location: string | null;
  NationalID: string | null;
  rating: number;
  AppLanguage: string;
  dob: string;
  nationalityID: number | null;
  profilePicture: string;
  AddressID: number | null;
  feelingID: number | null;
  emergencyUserProfileID: number | null;
  NationalityDetails: NationalityDetails | null;
}

export interface NationalityDetails {
  id: number;
  name: string;
  Code: string;
}

export interface RoleDetails {
  id: number;
  name: string;
}

export interface CartItemDetails {
  id: number;
  cartId: number;
  userId: number;
  ExcursionId: number;
  tourCode: string;
  Region: string;
  pickupTime: string;
  hotelId: number;
  hotelCode: string;
  sub_region: string;
  roomNo: string;
  reservationDate: string;
  tourOperatorCode: string;
  Guide: string;
  musNum: string;
  voucher: string;
  totalPrice: number;
  LastCancellableTime: string | null;
  discountAmount: number | null;
  discountRate: number | null;
  freeTicket: boolean | null;
  remark: string;
  ticketSerial: string | null;
  ticketNo: string | null;
  TourTicketID: number | null;
  TicketCanceled: boolean;
  CancelTimeAfterSale: string | null;
  title: string;
  name: string;
  age: number;
  NationalityCode: string;
  Nationality: string;
}

export interface ExcursionDetails {
  id: number;
  tourCode: string;
  region: string;
  date: string;
  pax: number;
  region_name: string;
  coverImage: string | null;
  YoungestAge: number | null;
  EldestAge: number | null;
  from_id: number | null;
  to_id: number | null;
  ratings: number;
  handiCap: string | null;
  featured: boolean | null;
  PassportImageRequired: boolean;
  TransportationProvided: boolean | null;
  TransportationType: string | null;
  active: boolean;
  draft: boolean;
  ExtraFilter: string | null;
  images: any[];
  details: ExcursionDetailsInner;
  To_City: { id: number; name: string } | null;
  From_City: { id: number; name: string } | null;
}

export interface ExcursionDetailsInner {
  id: number;
  tourCode: string;
  Name: string;
  Region: string | null;
  TransferRegion: string | null;
  Type: string | null;
  Category: string | null;
  LogID: number;
  Column1: string;
  AllowFree: boolean;
  MobileAllowChangePickupTime: boolean;
  LoroParkIntegration: boolean;
}

export interface ReviewsResponse {
  Reviews: Review[];
  message: string;
  totalCount: number;
}

export interface PersonalityDetails {
  id: number;
  photo: string;
  title: string;
  title_czech: string;
  title_polish: string;
  description: string;
  description_polish: string;
  description_czech: string;
}

export interface Answer {
  id: number;
  answer: string;
  answer_czech: string;
  answer_polish: string;
  PersonalityDetails: PersonalityDetails;
}

export interface Question {
  id: number;
  question: string;
  question_czech: string;
  question_polish: string;
  active: boolean;
  answer: Answer[];
}

export interface ExcursionPersonality {
  id: number;
  photo: string;
  title: string;
  title_czech: string;
  title_polish: string;
  description: string;
  description_polish: string;
  description_czech: string;
}

export interface ExcursionFeeling {
  id: number;
  name: string;
  name_polish: string;
  name_czech: string;
  icon: string | null;
}

export interface ExcursionAmenity {
  id: number;
  title: string;
  title_czech: string;
  title_polish: string;
  restriction: string;
  icon: string;
  active: boolean;
}

export interface ExcursionAvailability {
  id: number;
  tourCode: string;
  name: string;
  startDate: string;
  endDate: string;
  Monday: boolean;
  Tuesday: boolean;
  Wednesday: boolean;
  Thursday: boolean;
  Friday: boolean;
  Saturday: boolean;
  Sunday: boolean;
  region: string;
  MinPax: number | null;
  MaxPax: number | null;
}

export interface ExcursionDeparture {
  id: number;
  tourCode: string;
  Hotel: string;
  DepartureTime: string;
  Region: string;
  MeetingPoint: string | null;
  MeetingPointName: string | null;
}

export interface ExcursionPrice {
  id: number;
  TourCode: string;
  StartDate: string;
  EndDate: string;
  TourOperatorCode: string;
  Region: string;
  Currency: string;
  Price: number;
  ChildMinAge: number;
  ChildMaxAge: number;
  ChildDiscountPercentage: number | null;
  ChildPrice: number | null;
  InfantMinAge: number;
  InfantMaxAge: number;
  InfantDiscountPercentage: number | null;
  InfantPrice: number;
  Hotel: string | null;
  TourPackage: string | null;
  HotelCategory: string | null;
}

export interface ExcursionName {
  english: string | null;
  czech: string | null;
  polish: string | null;
}

export interface ExcursionDescription {
  english: string | null;
  czech: string | null;
  polish: string | null;
}

export interface ExcursionActivityTypeDetails {
  id: number;
  name: string;
  name_polish: string;
  name_czech: string;
}

export interface ExcursionSubTypeDetails {
  id: number;
  name: string;
  name_polish: string;
  name_czech: string;
  icon: string;
}

export interface ExcursionDetails {
  id: number;
  tourCode: string;
  Name: string;
  Region: string | null;
  TransferRegion: string | null;
  Type: string | null;
  Category: string | null;
  LogID: number;
  Column1: string;
  AllowFree: boolean;
  MobileAllowChangePickupTime: boolean;
  LoroParkIntegration: boolean;
}

export interface Excursion {
  id: number;
  tourCode: string;
  region: string;
  date: string;
  pax: number;
  region_name: string;
  coverImage: string | null;
  YoungestAge: number | null;
  EldestAge: number | null;
  from_id: number | null;
  to_id: number | null;
  ratings: number;
  handiCap: boolean | null;
  featured: boolean | null;
  PassportImageRequired: boolean;
  TransportationProvided: boolean | null;
  TransportationType: string | null;
  active: boolean;
  draft: boolean;
  ExtraFilter: any | null;
  name: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  description: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  overview: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  includes: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  exclusions: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  whatToBring: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  policies: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  images: {
    id: number;
    link: string;
  }[];
  addressDetails: any | null;
  ActivityTypeDetails: {
    id: number;
    name: string;
    name_polish: string;
    name_czech: string;
  };
  SubTypeDetails: {
    id: number;
    name: string;
    name_polish: string;
    name_czech: string;
    icon: string;
  };
  details: {
    id: number;
    tourCode: string;
    Name: string;
    Region: string | null;
    TransferRegion: string | null;
    Type: string | null;
    Category: string | null;
    LogID: number;
    Column1: string;
    AllowFree: boolean;
    MobileAllowChangePickupTime: boolean;
    LoroParkIntegration: boolean;
  };
  To_City: {
    id: number;
    name: string;
  } | null;
  From_City: {
    id: number;
    name: string;
  } | null;
  itineraries: any[];
  Personalities: {
    id: number;
    photo: string;
    title: string;
    title_czech: string;
    title_polish: string;
    description: string;
    description_polish: string;
    description_czech: string;
  }[];
  Feelings: {
    id: number;
    name: string;
    name_polish: string;
    name_czech: string;
    icon: string | null;
  }[];
  Amenities: {
    id: number;
    title: string;
    title_czech: string;
    title_polish: string;
    restriction: string;
    icon: string;
    active: boolean;
  }[];
  availability: {
    id: number;
    tourCode: string;
    name: string;
    startDate: string;
    endDate: string;
    Monday: boolean;
    Tuesday: boolean;
    Wednesday: boolean;
    Thursday: boolean;
    Friday: boolean;
    Saturday: boolean;
    Sunday: boolean;
    region: string;
    MinPax: number | null;
    MaxPax: number | null;
  };
  departures: {
    id: number;
    tourCode: string;
    Hotel: string;
    DepartureTime: string;
    Region: string;
    MeetingPoint: string | null;
    MeetingPointName: string | null;
  }[];
  Reviews: Review[];
  prices: {
    id: number;
    TourCode: string;
    StartDate: string;
    EndDate: string;
    TourOperatorCode: string;
    Region: string;
    Currency: string;
    Price: number;
    ChildMinAge: number;
    ChildMaxAge: number;
    ChildDiscountPercentage: number | null;
    ChildPrice: number | null;
    InfantMinAge: number;
    InfantMaxAge: number;
    InfantDiscountPercentage: number | null;
    InfantPrice: number;
    Hotel: string | null;
    TourPackage: string | null;
    HotelCategory: string | null;
  }[];
}

export interface AvatarState {
  questions: Question[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface AvatarApiResponse {
  Questions: Question[];
  message: string;
  totalCount: number;
}

export interface Question {
  id: number;
  question: string;
  question_czech: string;
  question_polish: string;
  active: boolean;
  answer: Answer[];
}

export interface Answer {
  id: number;
  answer: string;
  answer_czech: string;
  answer_polish: string;
  PersonalityDetails: PersonalityDetails;
}

export interface PersonalityDetails {
  id: number;
  photo: string;
  title: string;
  title_czech: string;
  title_polish: string;
  description: string;
  description_polish: string;
  description_czech: string;
}

export interface NationalitiesState {
  data: Nationality[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface NationalitiesResponse {
  Nationalities: Nationality[];
  message: string;
  totalCount: number;
}

export interface ExcursionsState {
  data: Excursion[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  page: number;
  hasMore: boolean;
  limit: number;
}

export interface ExcursionsResponse {
  Excursions: Excursion[];
  message: string;
  totalCount: number;
}

export interface QueryParams {
  limit?: number;
  active?: boolean;
  draft?: boolean;
  [key: string]: any;
}

export interface Feeling {
  id: number;
  name: string | null;
  name_polish: string | null;
  name_czech: string | null;
  icon: string | null;
}

export interface FeelingsResponse {
  Feelings: Feeling[];
  message: string;
  totalCount: number;
}

export interface FeelingsState {
  data: Feeling[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface Package {
  id: number;
  startDate: string | null;
  endDate: string | null;
  coverImage: string | null;
  Vendor: string | null;
  discountPercentage: number | null;
  YoungestAge: number | null;
  EldestAge: number | null;
  handiCap: boolean | null;
  featured: boolean | null;
  PassportImageRequired: boolean;
  TransportationProvided: boolean | null;
  TransportationType: string | null;
  active: boolean;
  draft: boolean;
  to_id: number | null;
  from_id: number | null;
  name: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  description: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  overview: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  includes: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  exclusions: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  whatToBring: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  policies: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  cancellationPolicy: {
    english: string | null;
    czech: string | null;
    polish: string | null;
  } | null;
  images: {
    id: number;
    link: string;
  }[];
  SubTypeDetails: {
    id: number;
    name: string;
    name_polish: string;
    name_czech: string;
    icon: string;
  };
  To_City: {
    id: number;
    name: string;
  } | null;
  From_City: {
    id: number;
    name: string;
  } | null;
  Nationalities: {
    id: number;
    name: string;
    Code: string;
  }[];
  Excursions: {
    id: number;
    tourCode: string;
    region: string;
    date: string;
    pax: number;
    region_name: string;
    coverImage: string | null;
    YoungestAge: number | null;
    EldestAge: number | null;
    from_id: number | null;
    to_id: number | null;
    ratings: number;
    handiCap: boolean | null;
    featured: boolean | null;
    PassportImageRequired: boolean;
    TransportationProvided: boolean | null;
    TransportationType: string | null;
    active: boolean;
    draft: boolean;
    ExtraFilter: any | null;
  }[];
  itineraries: {
    id: number;
    Package_id: number;
    Itinerary_id: number;
    title: string;
    title_polish: string;
    title_czech: string;
    duration: string;
    duration_polish: string;
    duration_czech: string;
    details: string;
    details_polish: string;
    details_czech: string;
    itineraryDetails: {
      id: number;
      icon: string;
      stepType: string;
      stepType_polish: string;
      stepType_czech: string;
    };
  }[];
  Personalities: {
    id: number;
    photo: string;
    title: string;
    title_czech: string;
    title_polish: string;
    description: string;
    description_polish: string;
    description_czech: string;
  }[];
  Feelings: {
    id: number;
    name: string;
    name_polish: string;
    name_czech: string;
    icon: string | null;
  }[];
  Amenities: {
    id: number;
    title: string;
    title_czech: string;
    title_polish: string;
    restriction: string;
    icon: string;
    active: boolean;
  }[];
}

export interface Program {
  ServiceType: string;
  ServiceName: string;
  Remarks: string | null;
  ServiceDateTime: string | null;
  Region: string;
  TourTicketNo: string;
  DepTime: string | null;
  ArrTime: string | null;
  Guide: string;
  OnlyTrfArrival: boolean | null;
  OnlyTrfDeparture: boolean | null;
}

export interface Hotel {
  id: number;
  HotelCode: string;
  name: string;
  Region: string;
  TransferRegion: string;
  checkIn: string;
  checkOut: string;
}

export interface MyProgramResponse {
  MyProgram: Program[];
  Guide: string;
  Hotel: Hotel;
  VoucherExpirationDate: string;
  VoucherExpired: boolean;
  message: string;
}

export interface PackagesState {
  data: Package[];
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
  page: number;
  hasMore: boolean;
  limit: number;
}

export interface PackagesResponse {
  Packages: Package[];
  message: string;
  totalCount: number;
}

export interface MyProgramState {
  data: MyProgramResponse | null;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
}

export interface MyProgramRequest {
  mus_number: string;
  voucher_id: string;
  TourOperatorCode?: string;
  TourReservationDate?: string;
  [key: string]: any;
}
export interface Guest {
  id: number;
  cartItem_id: number;
  title: string;
  name: string;
  email: string;
  age: number;
  NationalityCode: string;
  passportNo: string;
  mobile_number: string;
}

export interface CartDetails {
  id: number;
  userId: number;
  checkedOut: boolean;
  totalPrice: number;
  checkedOutAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface ExcursionDetails {
  id: number;
  tourCode: string;
  Name: string;
  Region: string | null;
  TransferRegion: string | null;
  Type: string | null;
  Category: string | null;
  LogID: number;
  Column1: string;
  AllowFree: boolean;
  MobileAllowChangePickupTime: boolean;
  LoroParkIntegration: boolean;
}

export interface Excursion {
  id: number;
  tourCode: string;
  region: string;
  date: string;
  pax: number;
  region_name: string;
  coverImage: string | null;
  YoungestAge: number | null;
  EldestAge: number | null;
  from_id: number | null;
  to_id: number | null;
  ratings: number;
  handiCap: boolean | null;
  featured: boolean | null;
  PassportImageRequired: boolean;
  TransportationProvided: boolean | null;
  TransportationType: string | null;
  active: boolean;
  draft: boolean;
}

export interface Hotel {
  id: number;
  HotelCode: string;
  name: string;
  Region: string;
  TransferRegion: string;
  Type: string;
  Category: string;
  LogID: number;
  Column1: string;
}

export interface CreditCardDetails {
  id: number;
  card_num: string;
  exp_date: string;
  cvv: string;
  user_id: number;
}

export interface PaymentDetails {
  id: number;
  cartItem_id: number;
  creditCardID: number;
  total_amount: number;
  paid_amount: number;
  currency: string;
  type: string;
  paymentStatus: string;
  creditCardDetails: CreditCardDetails;
}

export interface CartItem {
  id: number;
  cartId: number;
  userId: number;
  ExcursionId: number;
  tourCode: string;
  Region: string;
  pickupTime: string;
  hotelId: number;
  hotelCode: string;
  sub_region: string;
  roomNo: string;
  reservationDate: string;
  tourOperatorCode: string;
  Guide: string;
  musNum: string;
  voucher: string;
  totalPrice: number;
  LastCancellableTime: string;
  packageId: number | null;
  discountAmount: number | null;
  discountRate: number | null;
  freeTicket: boolean;
  remark: string;
  ticketSerial: string;
  ticketNo: string;
  TourTicketID: string;
  TicketCanceled: boolean;
  CancelTimeAfterSale: string | null;
  title: string;
  name: string;
  age: number;
  NationalityCode: string;
  Nationality: string;
  cartDetails: CartDetails;
  PackageDetails: any | null;
  Passengers: any[];
  Guests: Guest[];
  Excursion: Excursion;
  Hotel: Hotel;
  PaymentDetails: PaymentDetails;
}

export interface CartHistoryResponse {
  Cart: CartItem[];
  message: string;
  totalCount: number;
}

export interface CartQueryParams {
  limit?: number;
  page?: number;
  userId?: number;
}

export interface CartHistoryState {
  data: CartItem[];
  upcoming: CartItem[];
  history: CartItem[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  page: number;
  hasMore: boolean;
  limit: number;
  order: 'ASC' | 'DESC';
}



export interface UserProfile {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  gender: string;
  location: string | null;
  NationalID: string | null;
  rating: number;
  AppLanguage: string;
  dob: string;
  nationalityID: number | null;
  profilePicture: string;
  AddressID: number | null;
  feelingID: number | null;
  emergencyUserProfileID: number | null;
  userDetails: UserDetails;
}

export interface UserProfileResponse {
  userProfile: UserProfile;
  message: string;
}

export interface UserProfileState {
  profile: UserProfile | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
}


export interface FAQ {
  id: number;
  question: string;
  question_czech: string;
  question_polish: string;
  answer: string;
  answer_czech: string;
  answer_polish: string;
  groupId: number;
}

export interface FAQGroup {
  id: number;
  name: string;
  name_czech: string;
  name_polish: string;
  active: boolean;
  FAQ: FAQ[];
}

export interface APIFAQResponse {
  FAQGroup: FAQGroup[];
  message: string;
  totalCount: number;
}

export interface UserDetailsInner {
  id: number;
  firstName: string;
  lastName: string;
  mobileNumber: string;
  gender: string;
  location: string | null;
  NationalID: string | null;
  rating: number;
  AppLanguage: string;
  dob: string;
  nationalityID: number | null;
  profilePicture: string;
  AddressID: number | null;
  feelingID: number | null;
  emergencyUserProfileID: number | null;
  NationalityDetails: NationalityDetails | null;
}



export interface WishlistResponse {
  WishLists: Wishlist[];
  message: string;
  totalCount: number;
}

export interface Wishlist {
  id: number;
  userId: number;
  Excursion_id: number;
  createdAt: string;
  Excursion: Excursion;
  user: User;
}


export interface ExcursionDetails {
  id: number;
  tourCode: string;
  Name: string;
  Region: string | null;
  TransferRegion: string | null;
  Type: string | null;
  Category: string | null;
  LogID: number;
  Column1: string;
  AllowFree: boolean;
  MobileAllowChangePickupTime: boolean;
  LoroParkIntegration: boolean;
}


export interface Family {
    id: number;
    voucher_id: number;
    sur_name: string;
    FamilyMembers: FamilyMember[];
}


export interface RoleDetails {
    id: number;
    name: string;
}


export interface NationalityDetails {
    id: number;
    name: string;
    Code: string;
}

export interface FamiliesResponse {
    Families: FamilyType[];
    message: string;
    totalCount: number;
}

interface FamilyType {
    id: number;
    voucher_id: number;
    sur_name: string;
    FamilyMembers: FamilyMember[];
}

