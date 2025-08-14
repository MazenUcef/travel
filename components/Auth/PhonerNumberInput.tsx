import React from 'react';
import { View } from 'react-native';
import PhoneInput, { ICountry } from 'react-native-international-phone-number';

interface PhoneNumberInputProps {
    value: string;
    onChange: (phoneNumber: string) => void;
    onCountryChange: (country: ICountry) => void;
}

export default function PhoneNumberInput({ value, onChange, onCountryChange }: PhoneNumberInputProps) {
    const [selectedCountry, setSelectedCountry] = React.useState<ICountry | null>(null);

    return (
        <View style={{ width: '100%' }}>
            <PhoneInput
                value={value}
                defaultCountry='EG'
                onChangePhoneNumber={onChange}
                selectedCountry={selectedCountry}
                onChangeSelectedCountry={(country) => {
                    setSelectedCountry(country);
                    onCountryChange(country);
                }}
            />
        </View>
    );
}