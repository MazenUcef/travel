import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity, StyleSheet } from 'react-native';
import { FamilyMember } from '@/types';
import Checkbox from 'expo-checkbox';

interface FamilyMemberSelectionModalProps {
    visible: boolean;
    familyMembers: FamilyMember[];
    onSelect: (member: FamilyMember) => void;
    onClose: () => void;
}

export default function FamilyMemberSelectionModal({
    visible,
    familyMembers,
    onSelect,
    onClose
}: FamilyMemberSelectionModalProps) {
    const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null);


    return (
        <Modal
            visible={visible}
            transparent
            animationType="slide"
            onRequestClose={onClose}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <Text style={styles.title}>Select Family Member</Text>

                    {familyMembers?.map((member) => (
                        <View key={member.mus_number} style={styles.memberItem}>
                            <Checkbox
                                value={selectedMember?.mus_number === member.mus_number}
                                onValueChange={() => setSelectedMember(member)}
                            />
                            <View style={styles.memberInfo}>
                                <Text style={styles.memberName}>{member.name}</Text>
                                <Text style={styles.memberDetails}>
                                    {member.title} • {member.age} years • {member.Nationality}
                                </Text>
                            </View>
                        </View>
                    ))}

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity
                            style={styles.cancelButton}
                            onPress={onClose}
                        >
                            <Text style={styles.buttonText}>Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.confirmButton, !selectedMember && styles.disabledButton]}
                            onPress={() => {
                                if (selectedMember) {
                                    onSelect(selectedMember);
                                    onClose();
                                }
                            }}
                            disabled={!selectedMember}
                        >
                            <Text style={styles.buttonText}>Confirm</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalContent: {
        width: '90%',
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 20,
        textAlign: 'center',
    },
    memberItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    memberInfo: {
        marginLeft: 10,
    },
    memberName: {
        fontSize: 16,
        fontWeight: '500',
    },
    memberDetails: {
        fontSize: 14,
        color: '#666',
    },
    buttonContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 20,
    },
    cancelButton: {
        flex: 1,
        backgroundColor: '#ccc',
        padding: 10,
        borderRadius: 5,
        marginRight: 10,
        alignItems: 'center',
    },
    confirmButton: {
        flex: 1,
        backgroundColor: '#2F51A1',
        padding: 10,
        borderRadius: 5,
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.5,
    },
    buttonText: {
        color: 'white',
        fontWeight: 'bold',
    },
});