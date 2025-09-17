import React, {useEffect, useState} from 'react';
import {SafeAreaView, Text, Button, TextInput, View, Platform} from 'react-native';
import * as Beams from '../../src';

export default function App() {
  const [instanceId, setInstanceId] = useState('');
  const [interest, setInterest] = useState('news');

  useEffect(() => {
    const r1 = Beams.BeamsEvents.addListener('notification_received', e => console.log('received', e));
    const r2 = Beams.BeamsEvents.addListener('notification_opened', e => console.log('opened', e));
    return () => { r1.remove(); r2.remove(); };
  }, []);

  return (
    <SafeAreaView style={{padding: 24}}>
      <Text style={{fontSize: 24, fontWeight: '600'}}>Pusher Beams Demo</Text>
      <TextInput
        placeholder="Instance ID"
        autoCapitalize="none"
        value={instanceId}
        onChangeText={setInstanceId}
        style={{borderWidth: 1, marginVertical: 12, padding: 8}}
      />
      <Button title="Start Beams" onPress={async () => {
        await Beams.start(instanceId);
        if (Platform.OS === 'ios') await Beams.registerForRemoteNotificationsIOS();
      }} />

      <View style={{height: 16}} />

      <TextInput
        placeholder="interest (e.g. news)"
        value={interest}
        onChangeText={setInterest}
        style={{borderWidth: 1, marginVertical: 12, padding: 8}}
      />
      <Button title="Subscribe to interest" onPress={() => Beams.addDeviceInterest(interest)} />
    </SafeAreaView>
  );
}
