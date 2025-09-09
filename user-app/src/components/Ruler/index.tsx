import React, { useState, useRef } from 'react';
import { View, Text, FlatList, StyleSheet, Dimensions } from 'react-native';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');
const ITEM_HEIGHT = 50; // Height of each item in the ruler
const TOTAL_HEIGHT = 300; // Max value in cm

const VerticalRuler = () => {
  const [selectedHeight, setSelectedHeight] = useState(150); // Default selected height
  const listRef = useRef<FlatList>(null);

  const data = Array.from({ length: (TOTAL_HEIGHT / 10) + 1 }, (_, i) => i * 10);

  const handleScroll = (event: any) => {
    const yOffset = event.nativeEvent.contentOffset.y;
    const selectedValue = Math.round(yOffset / ITEM_HEIGHT) * 10;
    setSelectedHeight(selectedValue);
  };

  const scrollToDefault = () => {
    if (listRef.current) {
      const index = selectedHeight / 10;
      listRef.current.scrollToIndex({ index, animated: false });
    }
  };

  React.useEffect(() => {
    scrollToDefault();
  }, []);

  return (
    <View style={styles.container}>
      <FlatList
        ref={listRef}
        data={data}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <View style={[styles.item, selectedHeight === item && styles.selectedItem]}>
            <Text style={[styles.text, selectedHeight === item && styles.selectedText]}>{item}</Text>
          </View>
        )}
        getItemLayout={(data, index) => ({
          length: ITEM_HEIGHT,
          offset: ITEM_HEIGHT * index,
          index,
        })}
        showsVerticalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
      />
      <View style={styles.centerIndicator}>
        <Text style={styles.selectedHeight}>{selectedHeight} cm</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  item: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 16,
    color: '#555',
  },
  selectedItem: {
    backgroundColor: '#e0f7fa',
  },
  selectedText: {
    fontSize: 20,
    color: '#00796b',
    fontWeight: 'bold',
  },
  centerIndicator: {
    position: 'absolute',
    height: ITEM_HEIGHT,
    width: '100%',
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderColor: '#00796b',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedHeight: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00796b',
  },
});

export default VerticalRuler;
