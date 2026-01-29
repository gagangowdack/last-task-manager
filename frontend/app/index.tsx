import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function Index() {
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem('token').then(token => {
      setLoggedIn(!!token);
      setLoading(false);
    });
  }, []);

  if (loading) return null;

  return loggedIn 
    ? <Redirect href="/dashboard" />
    : <Redirect href="/login" />;
}
