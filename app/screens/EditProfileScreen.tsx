import React, { useState, useEffect } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useAuth } from "@/hooks/use-auth";

export default function EditProfileScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setEmail(user.email || "");
    }
  }, [user]);

  const handleSaveChanges = async () => {
    if (!name.trim() || !email.trim()) {
      setError("Please fill in all required fields");
      return;
    }

    setIsLoading(true);
    setError("");
    setSuccess("");

    try {
      // In a real app, you would call an API endpoint here
      // For now, we'll just show a success message
      setSuccess("Profile updated successfully!");
      setTimeout(() => {
        router.back();
      }, 1500);
    } catch (err: any) {
      setError(err.message || "Failed to update profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="pb-4 border-b border-border mb-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-4">
            <Text className="text-primary text-lg">← Back</Text>
          </TouchableOpacity>
          <Text className="text-3xl font-bold text-foreground">Edit Profile</Text>
        </View>

        {/* Form Fields */}
        <View className="gap-4">
          {/* Name Input */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Full Name</Text>
            <TextInput
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              placeholder="Your full name"
              placeholderTextColor="#95A5A6"
              value={name}
              onChangeText={setName}
              editable={!isLoading}
            />
          </View>

          {/* Email Input */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Email</Text>
            <TextInput
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              placeholder="your@email.com"
              placeholderTextColor="#95A5A6"
              value={email}
              onChangeText={setEmail}
              editable={!isLoading}
              keyboardType="email-address"
            />
          </View>

          {/* Phone Input */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Phone Number</Text>
            <TextInput
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              placeholder="+92 300 1234567"
              placeholderTextColor="#95A5A6"
              value={phone}
              onChangeText={setPhone}
              editable={!isLoading}
              keyboardType="phone-pad"
            />
          </View>

          {/* Error Message */}
          {error && <Text className="text-error text-sm">{error}</Text>}

          {/* Success Message */}
          {success && <Text className="text-success text-sm">{success}</Text>}

          {/* Save Button */}
          <TouchableOpacity
            className="bg-primary rounded-lg py-4 items-center mt-6"
            onPress={handleSaveChanges}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text className="text-white font-semibold text-base">Save Changes</Text>
            )}
          </TouchableOpacity>

          {/* Cancel Button */}
          <TouchableOpacity
            className="bg-surface border border-border rounded-lg py-4 items-center"
            onPress={() => router.back()}
            disabled={isLoading}
            activeOpacity={0.8}
          >
            <Text className="text-foreground font-semibold text-base">Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
