// SchoolSelectScreen.js

import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity } from 'react-native';
import { supabase } from '../lib/supabase';

export default function SchoolSelectScreen({ navigation }) {
  const [schools, setSchools] = useState([]);
  const [search, setSearch] = useState('');

  const fetchSchools = async (keyword) => {
    let query = supabase
      .from('schools')
      .select('*')
      .order('name');

    if (keyword) {
      query = query.ilike('name', `%${keyword}%`);
    }

    const { data, error } = await query;
    if (!error) setSchools(data);
  };

  useEffect(() => {
    fetchSchools('');
  }, []);

  return (
    <View style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 25, fontWeight: 'bold', marginBottom: 10 }}>
        어느 학교 다니고 있어?
      </Text>

      <TextInput
        placeholder="학교 검색"
        value={search}
        onChangeText={(t) => {
          setSearch(t);
          fetchSchools(t);
        }}
        style={{
          borderWidth: 1,
          borderRadius: 10,
          padding: 12,
          marginBottom: 20,
        }}
      />

      <FlatList
        data={schools}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => navigation.navigate('Home', { school: item.name })}
            style={{ paddingVertical: 15, borderBottomWidth: 0.5 }}
          >
            <Text style={{ fontSize: 18 }}>{item.name}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}
