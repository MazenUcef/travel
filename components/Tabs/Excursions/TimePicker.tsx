import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

interface TimePickerFieldProps {
    value: Date;
    onChange: (date: Date) => void;
    label?: string;
    error?: string;
}

export default function TimePickerField({ value, onChange, label, error }: TimePickerFieldProps) {
    const [showPicker, setShowPicker] = useState(false);

    const handleTimeChange = (selectedTime: Date) => {
        if (selectedTime) {
            onChange(selectedTime);
        }
        setShowPicker(false);
    };

    const formatTime = (date: Date) => {
        return date.toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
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
                    {value ? formatTime(value) : 'Select Time'}
                </Text>
            </TouchableOpacity>

            <DateTimePickerModal
                isVisible={showPicker}
                mode="time"
                onConfirm={handleTimeChange}
                onCancel={() => setShowPicker(false)}
                date={value || new Date()}
                display="spinner"
            />

            {error && <Text style={{ fontSize: 12, color: '#BE1833', marginTop: 4 }}>{error}</Text>}
        </View>
    );
}