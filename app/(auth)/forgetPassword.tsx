import {  ScrollView, Text, View } from 'react-native';
import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { router } from 'expo-router';
import { ForgotPasswordStyles } from '@/constants/Styles';
import AuthHeader from '@/components/Auth/AuthHeader';
import SmsIcon from '@/assets/icons/Auth/Sms';
import InputField from '@/components/Auth/InputField';
import CustomButton from '@/components/Auth/CustomeButton';

export default function ForgetPassword() {
    const { control, handleSubmit } = useForm();
    const [isNavigating, setIsNavigating] = useState(false);
    const onSubmit = (data: any) => {
        if (!isNavigating) {
            setIsNavigating(true);
            router.push({
                pathname: "/(auth)/verificationCode",
                params: { email: data.email },
            });

            setTimeout(() => setIsNavigating(false), 500);
        }
    };

    return (
        <AuthHeader>
            <View style={ForgotPasswordStyles.childrenWrapper}>
                <View
                    style={ForgotPasswordStyles.container}
                >
                    <ScrollView contentContainerStyle={ForgotPasswordStyles.ContentcontainerStyle}>
                        <Text style={ForgotPasswordStyles.HeaderText}>Forgot password</Text>
                        <View style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                            <Text style={ForgotPasswordStyles.Lable}>Type your email address </Text>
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
                                        {error && <Text style={ForgotPasswordStyles.errorMessage}>{error.message}</Text>}
                                    </>
                                )}
                            />
                            {
                                true && (
                                    <View style={ForgotPasswordStyles.SendEmailDescriptionContainer}>
                                        <Text style={ForgotPasswordStyles.SendEmailDescription}>A verification code is sent to your email</Text>
                                    </View>
                                )
                            }
                        </View>
                        <CustomButton
                            text="Send"
                            onPress={handleSubmit(onSubmit)}
                            buttonStyle={ForgotPasswordStyles.LoginButton}
                            textStyle={ForgotPasswordStyles.LoginButtonText}
                        />
                    </ScrollView>
                </View>
            </View>
        </AuthHeader>
    )
}

