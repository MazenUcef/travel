import { Dimensions, StyleSheet } from "react-native";

const { width } = Dimensions.get('window');

export const SigninStyles = StyleSheet.create({
    container: {
        flex: 1,
        display: "flex",
        width: "100%",
    },
    HeaderText: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 32
    },
    ContentcontainerStyle: {
        flexGrow: 1,
        margin: "auto",
        width: "100%",
    },
    InputContainer: {
        marginBottom: 16,
        width: "100%",
    },
    Lable: {
        fontSize: 14,
        fontWeight: "500",
        marginBottom: 8,
        color: "#1A2B49"
    },
    errorMessage: {
        fontSize: 12,
        color: "#BE1833",
    },
    ForgetPassword: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 32
    },
    ForgetPasswordText: {
        fontSize: 14,
        fontWeight: "500",
        color: "#1E1E1E"
    },
    LoginButton: {
        width: "100%",
        height: 54,
        marginHorizontal: "auto",
        backgroundColor: "#2F51A1",
        borderRadius: 12,
        paddingTop: 16,
        paddingHorizontal: 24
    },
    LoginButtonText: {
        fontWeight: 500,
        fontSize: 16,
        color: "#FFFFFF",
        textAlign: "center"
    },
    Actions: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 16,
        marginBottom: 48
    },
    DontHaveAcc: {
        fontWeight: 400,
        fontSize: 14,
        color: "#626262"
    },
    CreateAccount: {
        fontWeight: 600,
        fontSize: 14,
        color: "#2F51A1"
    },
    SignInWith: {
        color: "#757575",
        fontWeight: 400,
        fontSize: 14,
        textAlign: "center"
    },
    socials: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
        marginTop: 16
    },
    SocialButton: {
        width: "100%",
        height: 47,
        borderWidth: 1,
        borderBottomColor: "#E2E8F0",
        borderTopColor: "#E2E8F0",
        borderRightColor: "#E2E8F0",
        borderLeftColor: "#E2E8F0",
        borderRadius: 10,
        paddingVertical: 12,
        paddingHorizontal: 18,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
    },
    header: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    contentContainer: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    buttonContainer: {
        alignSelf: 'flex-end',
        marginRight: 24,
        marginBottom: 23
    },
    BackButton: {
        alignSelf: 'flex-start',
        marginLeft: 24,
        marginBottom: 23
    },
    button: {
        width: 172,
        height: 36,
        borderRadius: 8,
        overflow: 'hidden',
        borderColor: "#6d9fb9",
        borderWidth: 1
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '100%',
        paddingHorizontal: 12,
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginRight: 8,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoImage: {
        width: 290,
        height: 65
    },
    childrenWrapper: {
        flex: 1,
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 37,
        paddingHorizontal: 24,
    },
    scrollArea: {
        flexGrow: 0,
    },
})




export const SignupStyles = StyleSheet.create({
    ParentChildContainer: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 16
    },
    ParentChildContainerFirst: {
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
    },
    ConfirnPasswordContainer: {
        marginBottom: 32
    },
    ContentcontainerStyle: {
        flexGrow: 1,
    },
    HeaderText: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 32
    },
    InputContainer: {
        marginBottom: 16
    },
    pickerInput: {
        height: 48,
        padding: 12,
        borderWidth: 1,
        borderColor: '#E0EAFC',
        borderRadius: 12,
        color: '#1A2B49',
    },
    Input: {
        width: 165,
        height: 48,
        padding: 12,
        borderWidth: 1,
        borderBottomColor: "#E0EAFC",
        borderTopColor: "#E0EAFC",
        borderRightColor: "#E0EAFC",
        borderLeftColor: "#E0EAFC",
        borderRadius: 12
    },
    Lable: {
        fontSize: 14,
        fontWeight: "500",
        marginBottom: 8,
        color: "#1A2B49"
    },
    errorMessage: {
        fontSize: 12,
        color: '#BE1833',
        marginTop: 4,
    },
    LoginButton: {
        width: "100%",
        height: 54,
        marginTop: 32,
        backgroundColor: "#2F51A1",
        borderRadius: 12,
        paddingTop: 16,
        paddingVertical: 16,
        paddingHorizontal: 24
    },
    LoginButtonText: {
        fontWeight: 500,
        fontSize: 16,
        color: "#FFFFFF",
        textAlign: "center"
    },
    Actions: {
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        marginTop: 16,
        marginBottom: 48
    },
    DontHaveAcc: {
        fontWeight: 400,
        fontSize: 14,
        color: "#626262"
    },
    CreateAccount: {
        fontWeight: 600,
        fontSize: 14,
        color: "#2F51A1"
    },
    InputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#cfd6e9',
        borderRadius: 12,
        paddingLeft: 12,
        paddingRight: 12,
        backgroundColor: 'white',
        alignSelf: 'center',
        height: 48,
    },
    StyledInput: {
        flex: 1,
        fontSize: 14,
        color: '#333',
        width: 346,
    },
    container: {
        flex: 1,
        backgroundColor: '#FFFFFF'
    },
    header: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    contentContainer: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    buttonContainer: {
        alignSelf: 'flex-end',
        marginRight: 24,
        marginBottom: 23
    },
    BackButton: {
        alignSelf: 'flex-start',
        marginLeft: 24,
        marginBottom: 23
    },
    button: {
        width: 172,
        height: 36,
        borderRadius: 8,
        overflow: 'hidden',
        borderColor: "#6d9fb9",
        borderWidth: 1
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: '100%',
        width: '100%',
        paddingHorizontal: 12,
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginRight: 8,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoImage: {
        width: 290,
        height: 65
    },
    childrenWrapper: {
        flex: 1,
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 37,
        marginTop: "auto",
        paddingHorizontal: 24,
    },
    scrollArea: {
        flexGrow: 0,
    },
})


export const ForgotPasswordStyles = StyleSheet.create({
    container: {
        flex: 1,
        display: "flex",
        width: "100%",
    },
    HeaderText: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 32,
        width: "100%",
    },
    ContentcontainerStyle: {
        flexGrow: 1,
        width: "100%",
    },
    Lable: {
        fontSize: 14,
        width: "100%",
        fontWeight: "500",
        marginBottom: 8,
        color: "#1A2B49",
        alignSelf: "flex-start"
    },
    errorMessage: {
        fontSize: 12,
        color: "#BE1833",
        alignSelf: "flex-start",
    },
    LoginButton: {
        width: "100%",
        height: 54,
        backgroundColor: "#2F51A1",
        borderRadius: 12,
        paddingTop: 16,
        paddingVertical: 16,
        paddingHorizontal: 24,
        marginTop: 32
    },
    SendEmailDescriptionContainer: {
        marginTop: 12,
        alignSelf: "flex-start"
    },
    SendEmailDescription: {
        color: "#000000",
        fontSize: 12,
        fontWeight: 400
    },
    LoginButtonText: {
        fontWeight: 500,
        fontSize: 16,
        color: "#FFFFFF",
        textAlign: "center"
    },
    header: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    contentContainer: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    BackButton: {
        alignSelf: 'flex-start',
        marginLeft: 24,
        marginBottom: 23
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginRight: 8,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoImage: {
        width: 290,
        height: 65
    },
    childrenWrapper: {
        flex: 1,
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 37,
        paddingHorizontal: 24,
    },
})


export const ChangePasswordStyles = StyleSheet.create({
    container: {
        flex: 1,
        display: "flex"
    },
    HeaderText: {
        fontSize: 28,
        fontWeight: "700",
        marginBottom: 32
    },
    ContentcontainerStyle: {
        flexGrow: 1,
    },
    Lable: {
        fontSize: 14,
        fontWeight: "500",
        marginBottom: 8,
        color: "#1A2B49"
    },
    SendEmailDescription: {
        color: "#535758",
        fontSize: 12,
        fontWeight: 400,
        lineHeight: 16
    },
    SendEmailDescriptionContainer: {
        marginBottom: 16
    },
    ConfirnPasswordContainer: {
        marginBottom: 32
    },
    errorMessage: {
        fontSize: 12,
        color: "#BE1833",
    },
    LoginButton: {
        width: "100%",
        height: 54,
        backgroundColor: "#2F51A1",
        borderRadius: 12,
        paddingTop: 16,
        paddingVertical: 16,
        paddingHorizontal: 24
    },
    LoginButtonText: {
        fontWeight: 500,
        fontSize: 16,
        color: "#FFFFFF",
        textAlign: "center"
    },
    header: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    contentContainer: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    BackButton: {
        alignSelf: 'flex-start',
        marginLeft: 24,
        marginBottom: 23
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginRight: 8,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoImage: {
        width: 290,
        height: 65
    },
    childrenWrapper: {
        flex: 1,
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 37,
        paddingHorizontal: 24,
    },
})

export const VerificationStyles = StyleSheet.create({
    container: {
        flex: 1,
        display: 'flex',
    },
    HeaderText: {
        fontSize: 28,
        fontWeight: '700',
        marginBottom: 16,
    },
    ContentcontainerStyle: {
        flexGrow: 1,
    },
    Description: {
        fontWeight: '400',
        fontSize: 14,
        color: '#8E9596',
    },
    DescriptionConatiner: {
        marginBottom: 32,
    },
    codeContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginBottom: 32,
        gap: 10
    },
    codeInput: {
        width: 69,
        height: 78,
        borderWidth: 1,
        borderColor: '#E0EAFC',
        borderRadius: 12,
        textAlign: 'center',
        fontSize: 20,
        paddingHorizontal: 28
    },
    DidntReceive: {
        fontWeight: 400,
        fontSize: 14,
        color: "#00000099",
        textAlign: "center"
    },
    DidntReciContainer: {
        marginBottom: 12
    },
    ResendText: {
        color: "#2F51A1",
        fontSize: 14,
        fontWeight: 700,
        textAlign: "center"
    },
    LoginButton: {
        width: "100%",
        height: 54,
        backgroundColor: "#2F51A1",
        borderRadius: 12,
        paddingTop: 16,
        paddingVertical: 16,
        paddingHorizontal: 24,
        marginTop: 32
    },
    LoginButtonText: {
        fontWeight: 500,
        fontSize: 16,
        color: "#FFFFFF",
        textAlign: "center"
    },
    header: {
        flex: 1,
        width: '100%',
        backgroundColor: '#FFFFFF',
        overflow: 'hidden',
    },
    contentContainer: {
        paddingTop: 60,
        paddingBottom: 40,
    },
    BackButton: {
        alignSelf: 'flex-start',
        marginLeft: 24,
        marginBottom: 23
    },
    buttonText: {
        color: 'white',
        fontSize: 12,
        fontWeight: 'bold',
        marginRight: 8,
    },
    logoContainer: {
        alignItems: 'center',
    },
    logoImage: {
        width: 290,
        height: 65
    },
    childrenWrapper: {
        flex: 1,
        backgroundColor: 'white',
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        paddingTop: 37,
        paddingHorizontal: 24,
    },
});


export const OnboardIngStyles = StyleSheet.create({
    container: {
        flex: 1,
        position: "relative"
    },
    skipButton: {
        position: "absolute",
        width: 80,
        top: 60,
        right: 20,
        padding: 10,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
    },
    skipText: {
        fontSize: 16,
        fontWeight: "600",
    },
    sliderContainer: {
        flex: 1,
        overflow: 'hidden',
    },
    slider: {
        flex: 1,
        flexDirection: 'row',
        width: width * 3,
    },
    slide: {
        width: width,
        flex: 1
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingBottom: 51
    },
    image: {
        width: '100%',
        height: '100%',
    },
    textContainer: {
        alignItems: 'center',
        justifyContent: 'flex-end',
        height: "100%",
        marginBottom: 30
    },
    title: {
        fontSize: 28,
        fontWeight: '600',
        width: 285,
        textAlign: 'center',
        lineHeight: 36,
        color: '#ffffff',
        marginBottom: 16
    },
    description: {
        fontSize: 16,
        textAlign: 'center',
        color: '#ffffff',
        lineHeight: 24,
        width: 300,
        marginBottom: 24,
        fontWeight: "400"
    },
    button: {
        width: 276,
        height: 54,
        alignSelf: 'center',
        borderRadius: 25,
        marginBottom: 85,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        position: 'relative',
        overflow: 'hidden',
    },
    content: {
        width: '100%',
        height: '100%',
        margin: "auto",
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 10,
        flexDirection: 'row',
        zIndex: 1,
    },
    buttonText: {
        color: 'white',
        fontSize: 22,
        fontWeight: '600',
    },
});