import React, { FC, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Button,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { SecureStorage } from './src/utils/secureStorage';
import withAuth from './src/components/Hoc';

interface Address {
  city: string;
  state: string;
  pincode: string;
}

interface UserProps {
  name: string;
  age: number;
  address: Address;
}

const USER_KEY = 'USER-DETAILS';

const dummyUserData: UserProps = {
  name: 'Saurabh Soni',
  age: 26,
  address: {
    city: 'Pune',
    state: 'MH',
    pincode: '411028',
  },
};

const App: FC = () => {
  const [userInfo, setUserInfo] = useState<UserProps | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const loadUserFromKeychain = useCallback(async () => {
    setLoading(true);
    const storedUser = await SecureStorage.retrieve(USER_KEY);
    setUserInfo(storedUser);
    setLoading(false);
  }, []);

  const saveUserToKeychain = async () => {
    await SecureStorage.save(USER_KEY, dummyUserData);
    loadUserFromKeychain();
  };

  const resetUserInKeychain = async () => {
    await SecureStorage.remove(USER_KEY);
    loadUserFromKeychain();
  };

  useEffect(() => {
    loadUserFromKeychain();
  }, [loadUserFromKeychain]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Secure Keychain Storage</Text>

      <View style={styles.buttonContainer}>
        <View style={styles.buttonWrapper}>
          <Button title="Save User" onPress={saveUserToKeychain} />
        </View>
        <View style={styles.buttonWrapper}>
          <Button
            title="Reset User"
            onPress={resetUserInKeychain}
            color="#d9534f"
          />
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>User Info</Text>
        {loading ? (
          <ActivityIndicator size="large" color="#007bff" />
        ) : userInfo ? (
          <View style={styles.userDetails}>
            <Text style={styles.userText}>Name: {userInfo.name}</Text>
            <Text style={styles.userText}>Age: {userInfo.age}</Text>
            <Text style={styles.userText}>
              Location: {userInfo.address.city}, {userInfo.address.state},{' '}
              {userInfo.address.pincode}
            </Text>
          </View>
        ) : (
          <Text style={styles.noDataText}>⚠️ No user data found.</Text>
        )}
      </View>
    </ScrollView>
  );
};

export default withAuth(App);

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  buttonContainer: {
    marginBottom: 20,
  },
  buttonWrapper: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#ffffff',
    padding: 20,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    color: '#555',
  },
  userDetails: {
    gap: 4,
  },
  userText: {
    fontSize: 16,
    color: '#333',
  },
  noDataText: {
    fontSize: 16,
    fontStyle: 'italic',
    color: '#999',
  },
});
