import { Alert } from 'react-native';
import * as Keychain from 'react-native-keychain';

export const SecureStorage = {
  async save(key, value, biometric = false) {
    try {
      const options = {
        service: key,
        accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED,
        ...(biometric && {
          accessControl: Keychain.ACCESS_CONTROL.BIOMETRY_CURRENT_SET,
          authenticationPrompt: {
            title: 'Authenticate to save securely',
          },
        }),
      };

      await Keychain.setGenericPassword(key, JSON.stringify(value), options);
      return true;
    } catch (error) {
      Alert.alert('Save Error', error.message || String(error));
      return false;
    }
  },

  async retrieve(key, biometric = false) {
    try {
      const options = {
        service: key,
        ...(biometric && {
          authenticationPrompt: {
            title: 'Authenticate to access data',
          },
        }),
      };

      const credentials = await Keychain.getGenericPassword(options);
      return credentials ? JSON.parse(credentials.password) : null;
    } catch (error) {
      Alert.alert('Retrieve Error', error.message || String(error));
      return null;
    }
  },

  async remove(key) {
    try {
      await Keychain.resetGenericPassword({ service: key });
      return true;
    } catch (error) {
      Alert.alert('Remove Error', error.message || String(error));
      return false;
    }
  },
};
