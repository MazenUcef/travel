import { Alert, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { router } from 'expo-router';
import { SigninStyles } from '@/constants/Styles';
import { SigninFormData } from '@/types';
import AuthHeader from '@/components/Auth/AuthHeader';
import CheckboxField from '@/components/Auth/CheckBoxField';
import SmsIcon from '@/assets/icons/Auth/Sms';
import LockIcon from '@/assets/icons/Auth/Lock';
import AppleIcon from '@/assets/icons/Auth/AppleIcon';
import GoogleIcon from '@/assets/icons/Auth/GoogleIcon';
import InputField from '@/components/Auth/InputField';
import CustomButton from '@/components/Auth/CustomeButton';
import { clearError, signinUser } from '@/redux/slices/AuthSlice';
import { AppDispatch, RootState } from '@/redux/store';
import { useDispatch, useSelector } from 'react-redux';

export default function Signin() {
    const [isNavigating, setIsNavigating] = useState(false);
    const { control, handleSubmit } = useForm<SigninFormData>();
    const dispatch = useDispatch<AppDispatch>();
    const { status: authStatus, error: authError } = useSelector((state: RootState) => state.auth);


    type AllowedRoutes = "/(auth)/signup" | "/(auth)/signin" | "/(auth)/forgetPassword" | "/(root)/(tabs)/home";

    useEffect(() => {
        if (authError) {
            Alert.alert(
                "Error",
                authError,
                [
                    {
                        text: "OK",
                        onPress: () => dispatch(clearError()),
                    },
                ]
            );
        }
    }, [authError]);

    const handleNavigation = React.useCallback((route: AllowedRoutes) => {
        if (!isNavigating) {
            setIsNavigating(true);
            router.push(route);
            setTimeout(() => setIsNavigating(false), 500);
        }
    }, [isNavigating]);

    const onSubmit = async (data: SigninFormData) => {
        try {
            await dispatch(signinUser({ email: data.email, password: data.password })).unwrap();
            router.replace('/(root)/(tabs)/home');
        } catch (error) {
            console.error('Login error:', error);
        }
    };

    return (
        <AuthHeader>
            <View style={SigninStyles.childrenWrapper}>
                <ScrollView contentContainerStyle={SigninStyles.scrollArea}>
                    <View style={SigninStyles.ContentcontainerStyle}>
                        <Text style={SigninStyles.HeaderText}>Login</Text>
                        <View style={SigninStyles.InputContainer}>
                            <Text style={SigninStyles.Lable}>E-Mail</Text>
                            <Controller
                                name='email'
                                rules={{
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message: 'Enter a valid email address',
                                    }
                                }}
                                control={control}
                                render={({ field: { onChange, value, onBlur }, fieldState: { error } }) => (
                                    <>
                                        <InputField
                                            icon={<SmsIcon />}
                                            placeholder='Enter Your Email'
                                            placeholderTextColor={"#cfd6e9"}
                                            value={value}
                                            onChangeText={onChange}
                                            onBlur={onBlur}
                                            keyboardType="email-address"
                                            autoCapitalize="none"
                                        />
                                        {error && <Text style={SigninStyles.errorMessage}>{error.message}</Text>}
                                    </>
                                )}
                            />
                        </View>
                        <View style={SigninStyles.InputContainer}>
                            <Text style={SigninStyles.Lable}>Password</Text>
                            <Controller
                                name='password'
                                control={control}
                                rules={{
                                    required: 'Password is required'
                                }}
                                render={({ field: { onChange, value, onBlur }, fieldState: { error } }) => (
                                    <>
                                        <InputField
                                            icon={<LockIcon />}
                                            placeholder="Enter Your Password"
                                            placeholderTextColor="#cfd6e9"
                                            value={value}
                                            onChangeText={onChange}
                                            onBlur={onBlur}
                                            secureTextEntry
                                            showPasswordToggle
                                        />
                                        {error && <Text style={SigninStyles.errorMessage}>{error.message}</Text>}
                                    </>
                                )}
                            />
                        </View>
                        <View style={SigninStyles.ForgetPassword}>
                            <Controller
                                name="rememberMe"
                                control={control}
                                defaultValue={false}
                                render={({ field: { onChange, value } }) => (
                                    <CheckboxField
                                        label="Remember me"
                                        value={value ?? false}
                                        onChange={onChange}
                                    />
                                )}
                            />
                            <TouchableOpacity
                                onPress={() => handleNavigation("/(auth)/forgetPassword")}
                                disabled={isNavigating}
                            >
                                <Text style={SigninStyles.ForgetPasswordText}>Forget Password?</Text>
                            </TouchableOpacity>
                        </View>
                        <CustomButton
                            text="Login"
                            loadingText="Logging in..."
                            isLoading={authStatus === "loading"}
                            onPress={handleSubmit(onSubmit)}
                            buttonStyle={SigninStyles.LoginButton}
                            textStyle={SigninStyles.LoginButtonText}
                        />
                        <View style={SigninStyles.Actions}>
                            <Text style={SigninStyles.DontHaveAcc}>Don't Have an account? </Text>
                            <TouchableOpacity
                                onPress={() => handleNavigation("/(auth)/signup")}
                                disabled={isNavigating}
                            >
                                <Text style={SigninStyles.CreateAccount}>Create Account</Text>
                            </TouchableOpacity>
                        </View>
                        <View>
                            <Text style={SigninStyles.SignInWith}>or sign in with</Text>
                        </View>
                        <View style={SigninStyles.socials}>
                            {
                                Platform.OS === "ios" ?
                                    (
                                        <TouchableOpacity style={SigninStyles.SocialButton}>
                                            <View>
                                                <AppleIcon />
                                            </View>
                                        </TouchableOpacity>
                                    )
                                    :
                                    (
                                        <TouchableOpacity style={SigninStyles.SocialButton}>
                                            <View>
                                                <GoogleIcon />
                                            </View>
                                        </TouchableOpacity>
                                    )
                            }
                        </View>
                    </View>
                </ScrollView>
            </View>
        </AuthHeader>
    )
}