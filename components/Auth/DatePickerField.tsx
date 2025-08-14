import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

interface DatePickerFieldProps {
    value: Date;
    onChange: (date: Date) => void;
    label?: string;
    error?: string;
}

export default function DatePickerField({ value, onChange, label, error }: DatePickerFieldProps) {
    const [showPicker, setShowPicker] = useState(false);

    const handleDateChange = (selectedDate: Date) => {
        if (selectedDate) {
            onChange(selectedDate);
        }
        setShowPicker(false);
    };

    const formatDate = (date: Date) => {
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit'
        });
    };

    return (
        <View>
            {label && <Text style={{ fontSize: 14, fontWeight: '500', marginBottom: 8, color: '#1A2B49' }}>{label}</Text>}

            <TouchableOpacity
                onPress={() => setShowPicker(true)}
                style={{
                    height: 48,
                    padding: 12,
                    borderWidth: 1,
                    borderColor: error ? '#BE1833' : '#E0EAFC',
                    borderRadius: 12,
                    justifyContent: 'center',
                }}
            >
                <Text style={{ color: value ? '#1A2B49' : '#cfd6e9' }}>
                    {value ? formatDate(value) : 'Select Date'}
                </Text>
            </TouchableOpacity>

            <DateTimePickerModal
                isVisible={showPicker}
                mode="date"
                onConfirm={handleDateChange}
                onCancel={() => setShowPicker(false)}
                date={value || new Date()}
                maximumDate={new Date()}
                display="spinner"
            />

            {error && <Text style={{ fontSize: 12, color: '#BE1833', marginTop: 4 }}>{error}</Text>}
        </View>
    );
}