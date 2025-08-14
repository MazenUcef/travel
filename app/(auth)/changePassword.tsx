import { ScrollView, Text, View } from 'react-native';
import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { ChangePasswordStyles } from '@/constants/Styles';
import AuthHeader from '@/components/Auth/AuthHeader';
import LockIcon from '@/assets/icons/Auth/Lock';
import InputField from '@/components/Auth/InputField';
import CustomButton from '@/components/Auth/CustomeButton';

export default function ChangePassword() {
    const { control, handleSubmit, watch } = useForm({
        defaultValues: {
            password: '',
            confirmPassword: ''
        }
    });

    const password = watch('password');

    const onSubmit = (data: any) => {
console.log('Change Password Data:', data);

    }

    return (
        <AuthHeader>
            <View style={ChangePasswordStyles.childrenWrapper}>
                <View
                    style={ChangePasswordStyles.container}
                >
                    <ScrollView contentContainerStyle={ChangePasswordStyles.ContentcontainerStyle}>
                        <Text style={ChangePasswordStyles.HeaderText}>Change Password</Text>
                        <View>
                            <Text style={ChangePasswordStyles.Lable}>Type your new password</Text>
                            <Controller
                                name='password'
                                control={control}
                                rules={{
                                    required: 'Password is required',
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
                                        {error && <Text style={ChangePasswordStyles.errorMessage}>{error.message}</Text>}
                                    </>
                                )}
                            />
                        </View>
                        <View style={ChangePasswordStyles.SendEmailDescriptionContainer}>
                            <Text style={ChangePasswordStyles.SendEmailDescription}>minimum 8 characters, including 1 uppercase letter,  1 lowercase letter, 1 number, and 1 special character.</Text>
                        </View>
                        <View style={ChangePasswordStyles.ConfirnPasswordContainer}>
                            <Text style={ChangePasswordStyles.Lable}>Confirm password</Text>
                            <Controller
                                name='confirmPassword'
                                control={control}
                                rules={{
                                    required: 'Please confirm your password',
                                    validate: value => value === password || 'Your passwords don’t match. Try again.'
                                }}
                                render={({ field: { onChange, value, onBlur }, fieldState: { error } }) => (
                                    <>
                                        <InputField
                                            icon={<LockIcon />}
                                            placeholder="Confirm Your Password"
                                            placeholderTextColor="#cfd6e9"
                                            value={value}
                                            onChangeText={onChange}
                                            onBlur={onBlur}
                                            secureTextEntry
                                            showPasswordToggle
                                        />
                                        {error && <Text style={ChangePasswordStyles.errorMessage}>{error.message}</Text>}
                                    </>
                                )}
                            />
                        </View>
                        <CustomButton
                            text="Change password"
                            onPress={handleSubmit(onSubmit)}
                            buttonStyle={ChangePasswordStyles.LoginButton}
                            textStyle={ChangePasswordStyles.LoginButtonText}
                        />
                    </ScrollView>
                </View>
            </View>
        </AuthHeader>
    )
}