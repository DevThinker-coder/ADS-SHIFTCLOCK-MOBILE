/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React from 'react';

import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { StatusBar } from 'react-native';

import { Provider } from 'jotai';

import LocalesProvider from 'context/locales';
import useCurrentLocale from 'hooks/use-current-locale';
import Navigation from 'navigation';
import store from 'store';

const App = (): JSX.Element => {
  const { selectedLocale } = useCurrentLocale();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar
        backgroundColor="transparent"
        barStyle="dark-content"
        translucent
      />
      <SafeAreaProvider>
        <Provider store={store}>
          <LocalesProvider defaultLocale="en" locale={selectedLocale}>
            <Navigation />
          </LocalesProvider>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;
