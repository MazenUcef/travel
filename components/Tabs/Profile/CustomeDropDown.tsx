import { useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";

interface Option {
  value: string;
  label: string;
}

interface CustomDropdownProps {
  options: Option[];
  selectedValue: string;
  onSelect: (value: string) => void;
  placeholder: string;
  disabled?: boolean;
  error?: string;
}

const CustomDropdown = ({
  options,
  selectedValue,
  onSelect,
  placeholder,
  disabled,
  error,
}: CustomDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={{ position: "relative" }}>
      <TouchableOpacity
        style={{
          width: "100%",
          height: 52,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: "#BFC9E2",
          paddingHorizontal: 20,
          justifyContent: "center",
          backgroundColor: disabled ? "#f5f5f5" : "white",
        }}
        onPress={() => !disabled && setIsOpen((prev) => !prev)}
        disabled={disabled}
      >
        <Text
          style={{
            color: selectedValue ? "black" : "#cfd6e9",
            fontSize: 16,
          }}
        >
          {selectedValue || placeholder}
        </Text>
      </TouchableOpacity>
      {isOpen && (
        <View
          style={{
            position: "absolute",
            top: 54,
            left: 0,
            right: 0,
            backgroundColor: "white",
            borderRadius: 12,
            borderWidth: 1,
            borderColor: "#BFC9E2",
            maxHeight: 200,
            zIndex: 1000,
          }}
        >
          <ScrollView>
            {options.map((option) => (
              <TouchableOpacity
                key={option.value}
                style={{
                  padding: 12,
                  borderBottomWidth: 1,
                  borderBottomColor: "#f0f0f0",
                }}
                onPress={() => {
                  onSelect(option.value);
                  setIsOpen(false);
                }}
              >
                <Text style={{ fontSize: 16 }}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      )}
      {error && !disabled && (
        <Text style={{ color: "red", fontSize: 12, marginTop: 4 }}>
          {error}
        </Text>
      )}
    </View>
  );
};

export default CustomDropdown;