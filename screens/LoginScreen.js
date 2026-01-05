// screens/LoginScreen.js
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import * as WebBrowser from 'expo-web-browser';
import * as Linking from 'expo-linking';
import { supabase } from '../lib/supabase';

WebBrowser.maybeCompleteAuthSession();

export default function LoginScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  const signInWithKakao = async () => {
    try {
      setLoading(true);

      const redirectUrl = Linking.createURL('/auth/callback');

      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'kakao',
        options: {
          redirectTo: redirectUrl,
        },
      });

      if (error) {
        console.error('Kakao Login Error:', error);
        setLoading(false);
        return;
      }

      // 카카오 로그인 성공 → 학교 선택 화면으로 이동
      navigation.replace('SchoolSelect');
    } catch (err) {
      console.error('Login Failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>환영합니다</Text>
      <Text style={styles.subtitle}>카카오로 로그인</Text>

      <TouchableOpacity
        style={styles.kakaoBtn}
        onPress={signInWithKakao}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#000" />
        ) : (
          <Text style={styles.kakaoBtnText}>카카오로 계속하기</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 30,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 40,
  },
  kakaoBtn: {
    backgroundColor: '#FEE500',
    width: '100%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  kakaoBtnText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
});
