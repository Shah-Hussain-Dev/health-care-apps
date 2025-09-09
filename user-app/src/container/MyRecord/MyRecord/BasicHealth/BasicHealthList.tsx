import { FlatList, StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import useCustomHeader from 'hooks/useCustomHeader'
import { useRoute, RouteProp, ParamListBase, useNavigation } from '@react-navigation/native'
import { BasicReportType, ReportPatientType } from 'type/reports/basicReportType'
import axios from 'axios'
import { BASIC_CHECK_UP_REPORT } from 'configs/Const'
import { StackNavigation } from 'navigation'
import { getUserToken } from 'utils/localStorage/asynStorage'
import NotFound from 'components/NotFound/NotFound'
import BasicReportCard from 'components/Reports/BasicReportCard'
import Loader from 'components/Loader/Loader'

type Props = {}

const BasicHealthList = (props: Props) => {
  const {params} = useRoute<RouteProp<ParamListBase>>();
  const {navigate, goBack} = useNavigation<StackNavigation>();
  const [reports, setReports] = useState<BasicReportType[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [visible, setVisible] = React.useState(false);
 
  const [user, setUser] = useState<ReportPatientType>();
  useCustomHeader("Basic Health Reports");
  useEffect(() => {
    getReportData();
  }, []);
  // Initial report data
  const getReportData = async () => {
    try {
      setLoading(true);
      const payload = {
        profile_id: params?.userId,
      };

      const token = await getUserToken();
      const response = await axios.post(BASIC_CHECK_UP_REPORT, payload, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      const result = response.data;
      if (!result.status) {
        // showNotification('error', 'Error', result?.message);
        return;
      }

      if (result.status) {
        setReports(result?.data?.report);
        setUser(result?.data?.patient);
      }
    } catch (error) {
      console.log('Error fetching report data', error);
    } finally {
      setLoading(false);
    }
  };

    if( !loading && !reports?.length){
      return  <NotFound
      title="No Report Found"
      height={70}
      btnEnable={false}
    />
    }

  return (
    <View className='flex-1 '>
    {!loading ? ( <View className='mt-3 mb-4'>
      <FlatList
      data={reports}
      keyExtractor={(report=>report.id.toString())}
      renderItem={({item})=><BasicReportCard data={item}/>}
      />
     </View>) : null}
     <Loader loading={loading}/>
    </View>
  ) 
} 


export default BasicHealthList
