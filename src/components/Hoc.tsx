import React from 'react';
import { View, Text } from 'react-native';

const withAuth = (WrappedComponent: React.ComponentType<any>) => {
  const HOC = (props: any) => {
    const isAuthenticated = true;

    return isAuthenticated ? (
      <WrappedComponent {...props} />
    ) : (
      <View style={{ padding: 20 }}>
        <Text style={{ fontSize: 16, color: 'red' }}>
          User not authenticated!
        </Text>
      </View>
    );
  };

  return HOC;
};

export default withAuth;
