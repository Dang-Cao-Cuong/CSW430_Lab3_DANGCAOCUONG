/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import React, { useState } from 'react';
import { NewAppScreen } from '@react-native/new-app-screen';
import { StatusBar, StyleSheet, useColorScheme, View, FlatList, Image } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Product from './Products/Product.js';
import { BottomNavigation, Button, Text } from 'react-native-paper';
import Product_Add from './Products/Product_Add.js';
import ProductSearch from './Products/Product_Search.js';
import Product_Detail from './Products/Product_Detail.js';
function App() {
  const isDarkMode = useColorScheme() === 'dark';
  const [index, setIndex] = useState(0);
  const [routes] = useState([
    { key: 'Product', title: 'Products', focusedIcon: 'package-variant' },
    { key: 'Product_Add', title: 'Add', focusedIcon: 'plus-box-outline' },
    { key: 'ProductSearch', title: 'Search', focusedIcon: 'magnify' },
    { key: 'Product_Detail', title: 'Detail', focusedIcon: 'information-outline' },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    Product: Product,
    Product_Add: Product_Add,
    ProductSearch: ProductSearch,
    Product_Detail: Product_Detail,
  });

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <BottomNavigation
        navigationState={{ index, routes }}
        onIndexChange={setIndex}
        renderScene={renderScene}
      />
    </SafeAreaProvider>
  );
}


  

export default App;
