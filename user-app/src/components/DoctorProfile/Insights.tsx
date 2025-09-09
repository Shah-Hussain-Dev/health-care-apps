import React, {memo} from 'react';
import {View, StyleSheet, FlatList, Modal} from 'react-native';
import SearchBox from 'elements/SearchBox';
import ButtonIconHeader from 'elements/Buttons/ButtonIconHeader';
import {Colors} from 'configs';
import Theme from 'style/Theme';
import useModalWithKeyboard from 'hooks/useModalWithKeyboard';
import ModalInsightsFilter from 'components/ModalInsightsFilter';
import Container from 'elements/Layout/Container';

interface InsightsProps {
  insights?: any;
  filterInsights?: any;
}

const Insights = memo(({insights, filterInsights}: InsightsProps) => {
  const [searchKey, setSearchKey] = React.useState<string>('');
  const {
    visible: visibleFilter,
    open: openFilter,
    close: closeFilter,
    translateY: translateYFilter,
  } = useModalWithKeyboard(false);

  const listHeaderComponent = React.useCallback(() => {
    return (
      <View style={styles.searchView}>
        <SearchBox
          placeholder={'Search question, tip...'}
          value={searchKey}
          onChangeText={setSearchKey}
          style={styles.search}
        />
        <ButtonIconHeader
          onPress={openFilter}
          tintColor={Colors.GrayBlue}
          icon={'filter'}
        />
      </View>
    );
  }, [searchKey, openFilter]);

  const handlePressItem = (item: any) => {};

 

  return (
    <Container style={styles.container}>
     
      <Modal
        visible={visibleFilter}
        onRequestClose={closeFilter}
        transparent
        animationType={'fade'}>
        <ModalInsightsFilter
          data={filterInsights}
          close={closeFilter}
          translateY={translateYFilter}
          handleShowResults={closeFilter}
        />
      </Modal>
    </Container>
  );
});

export default Insights;

const styles = StyleSheet.create({
  container: {},
  searchView: {
    ...Theme.flexRow,
    paddingHorizontal: 24,
    marginTop: 24,
  },
  search: {
    flex: 1,
    marginTop: 0,
    marginRight: 16,
    backgroundColor: Colors.Isabelline,
    borderWidth: 0,
  },
  healthFeedItem: {
    marginTop: 24,
    marginHorizontal: 16,
  },
});
