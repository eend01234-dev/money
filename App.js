// App.js (연결 테스트용 - 아주 간단)
import React, { useEffect, useState } from 'react';
import { SafeAreaView, Text } from 'react-native';
import { supabase } from './lib/supabase';

export default function App() {
  const [msg, setMsg] = useState('Supabase 연결 테스트 중...');

  useEffect(() => {
    (async () => {
      try {
        // orgs 테이블에서 1건만 읽어보기 (테이블 없으면 에러가 나도 연결은 된 것!)
        const { data, error } = await supabase.from('orgs').select('id').limit(1);
        if (error) throw error;
        setMsg('✅ Supabase 연결 OK! (orgs 조회 성공)');
      } catch (e) {
        setMsg('🔴 연결은 시도됨, 응답: ' + e.message);
      }
    })();
  }, []);

  return (
    <SafeAreaView style={{ flex:1, alignItems:'center', justifyContent:'center' }}>
      <Text style={{ fontSize:16 }}>{msg}</Text>
    </SafeAreaView>
  );
}
