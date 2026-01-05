// lib/kakaoAuth.js
import * as AuthSession from 'expo-auth-session';
import Constants from 'expo-constants';

// 카카오 로그인 주소들
const discovery = {
  authorizationEndpoint: 'https://kauth.kakao.com/oauth/authorize',
  tokenEndpoint: 'https://kauth.kakao.com/oauth/token',
};

// 개발 중엔 Expo 프록시 사용
const useProxy = true;

// 로그인 후 돌아올 주소 만들기
export function getRedirectUri() {
  return AuthSession.makeRedirectUri({ useProxy, scheme: 'myapp', path: 'redirect' });
}

// 카카오 로그인 요청 만들기
export function useKakaoAuthRequest() {
  const redirectUri = getRedirectUri();
  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: Constants.expoConfig?.extra?.kakaoRestApiKey, // 카카오 REST API 키
      redirectUri,
      responseType: AuthSession.ResponseType.Code,
    },
    discovery
  );
  return { request, response, promptAsync, redirectUri };
}

// 로그인 후 유저 정보 가져오기
export async function fetchKakaoUserInfo(accessToken) {
  const res = await fetch('https://kapi.kakao.com/v2/user/me', {
    headers: { Authorization: `Bearer ${accessToken}` },
  });
  if (!res.ok) throw new Error('Failed to fetch Kakao profile');
  return res.json();
}
