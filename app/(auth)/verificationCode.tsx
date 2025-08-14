import AuthHeader from '@/components/Auth/AuthHeader';
import CustomButton from '@/components/Auth/CustomeButton';
import { VerificationStyles } from '@/constants/Styles';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useRef } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { ScrollView, Text, TextInput, TouchableOpacity, View } from 'react-native';



interface FormData {
    code: string[];
}


type TextInputRef = TextInput | null;

export default function VerificationCode() {
    const { control, handleSubmit } = useForm<FormData>({
        defaultValues: {
            code: ['', '', '', ''],
        },
    });
    const { email } = useLocalSearchParams<{ email: string }>();
    const inputs = useRef<TextInputRef[]>([]);

    const handleChange = (text: string, index: number, onChange: (value: string) => void) => {
        onChange(text);
        if (text && index < 3) {
            inputs.current[index + 1]?.focus();
        }
        if (!text && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };
    const onSubmit = (data: any) => {
        const verificationCode = data.code.join('');
console.log(verificationCode);

    };


    return (
        <AuthHeader>
            <View style={VerificationStyles.childrenWrapper}>
                <View
                    style={VerificationStyles.container}
                >
                    <ScrollView contentContainerStyle={VerificationStyles.ContentcontainerStyle}>
                        <Text style={VerificationStyles.HeaderText}>Verification Code</Text>
                        <View style={VerificationStyles.DescriptionConatiner}>
                            <Text style={VerificationStyles.Description}>
                                We texted you a code to verify your email address {email || 'unknown'}
                            </Text>
                        </View>
                        <View style={VerificationStyles.codeContainer}>
                            {Array(4)
                                .fill(0)
                                .map((_, index) => (
                                    <Controller
                                        key={index}
                                        control={control}
                                        name={`code.${index}`}
                                        rules={{
                                            required: 'Code is required',
                                            pattern: {
                                                value: /^[0-9]$/,
                                                message: 'Enter a valid digit',
                                            },
                                        }}
                                        render={({ field: { onChange, onBlur, value } }) => (
                                            <View>
                                                <TextInput
                                                    ref={(ref) => { inputs.current[index] = ref; }}
                                                    style={[VerificationStyles.codeInput]}
                                                    value={value}
                                                    onChangeText={(text) => handleChange(text, index, onChange)}
                                                    onBlur={onBlur}
                                                    keyboardType="numeric"
                                                    maxLength={1}
                                                    textContentType="oneTimeCode"
                                                    autoFocus={index === 0}
                                                />
                                            </View>
                                        )}
                                    />
                                ))}
                        </View>
                        <View style={VerificationStyles.DidntReciContainer}>
                            <Text style={VerificationStyles.DidntReceive}>I didn’t receive a code</Text>
                        </View>
                        <TouchableOpacity>
                            <Text style={VerificationStyles.ResendText}>Resend</Text>
                        </TouchableOpacity>
                        <View>
                            <CustomButton
                                text='Submit Verfication code'
                                onPress={handleSubmit(onSubmit)}
                            />
                            {/* <TouchableOpacity
                                style={VerificationStyles.LoginButton}
                                onPress={handleSubmit(onSubmit)}
                            >
                                <Text style={VerificationStyles.LoginButtonText}>Submit Verfication code</Text>
                            </TouchableOpacity> */}
                            <TouchableOpacity onPress={() => router.push("/changePassword")} style={{ marginTop: 20 }}>
                                <Text>Switch</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </AuthHeader>
    );
}