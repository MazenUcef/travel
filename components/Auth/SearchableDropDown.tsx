import React, { useState } from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    Modal,
    FlatList,
    StyleSheet,
    Pressable,
    TextInput,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

type Option = {
    id: number;
    name: string;
    Code: string;
};

type Props = {
    name: string;
    options: Option[];
    selectedId: number | null;
    onChange: (val: number) => void;
    placeholder?: string;
    error?: string;
};

export default function SearchableDropDown({
    name,
    options,
    selectedId,
    onChange,
    placeholder = 'Select',
    error,
}: Props) {
    const [visible, setVisible] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');

    const selectedOption = options.find(opt => opt.id === selectedId);
    const selectedLabel = selectedOption?.name || '';

    // Filter options based on search term
    const filteredOptions = options.filter(option =>
        option.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <View>
            <Text style={styles.label}>{name}</Text>
            <TouchableOpacity
                style={styles.dropdown}
                onPress={() => setVisible(true)}
            >
                <Text style={[styles.selectedText, !selectedId && { color: '#cfd6e9' }]}>
                    {selectedLabel || placeholder}
                </Text>
                <Ionicons name="chevron-down" size={20} color="#333" />
            </TouchableOpacity>
            {error && <Text style={styles.error}>{error}</Text>}

            <Modal
                visible={visible}
                transparent
                animationType="fade"
                onRequestClose={() => setVisible(false)}
            >
                <Pressable style={styles.overlay} onPress={() => setVisible(false)}>
                    <View style={styles.modalContent}>
                        {/* Search Bar */}
                        <TextInput
                            style={styles.searchInput}
                            placeholder="Search..."
                            placeholderTextColor="#cfd6e9"
                            value={searchTerm}
                            onChangeText={setSearchTerm}
                            autoFocus
                        />
                        <FlatList
                            data={filteredOptions}
                            keyExtractor={(item) => item.id.toString()}
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.option}
                                    onPress={() => {
                                        onChange(item.id);
                                        setVisible(false);
                                    }}
                                >
                                    <Text style={styles.optionText}>{item.name}</Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                </Pressable>
            </Modal>
        </View>
    );
}

const styles = StyleSheet.create({
    label: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 8,
        color: '#1A2B49',
    },
    dropdown: {
        height: 48,
        paddingHorizontal: 12,
        borderWidth: 1,
        borderColor: '#E0EAFC',
        borderRadius: 12,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
    },
    selectedText: {
        fontSize: 16,
        color: '#000',
    },
    error: {
        fontSize: 12,
        color: '#BE1833',
        marginTop: 4,
    },
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.3)',
        justifyContent: 'center',
        padding: 20,
    },
    modalContent: {
        backgroundColor: 'white',
        borderRadius: 12,
        maxHeight: 300,
        paddingVertical: 8,
    },
    searchInput: {
        height: 40,
        paddingHorizontal: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#E0EAFC',
        marginBottom: 8,
        fontSize: 14,
        color: '#333',
    },
    option: {
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    optionText: {
        fontSize: 16,
        color: '#1A2B49',
    },
});