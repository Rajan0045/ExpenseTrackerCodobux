import { BackHandler, Alert } from 'react-native';

/**
 * Attaches an event listener that handles the Android-only hardware back button.
 * @param  {Function} callback The function to call on back press
 */
const handleAndroidBackButton = (callback) => {
  BackHandler.addEventListener('hardwareBackPress', callbackWrapper);

  function callbackWrapper() {
    callback(); // your logic
    return true; // prevent default behavior (like exiting the app)
  }

  return callbackWrapper; // return so you can remove it later
};

/**
 * Removes the specific handler. Must pass the same function reference.
 */
const removeAndroidBackButtonHandler = (callback) => {
  BackHandler.removeEventListener('hardwareBackPress', callback);
};

/**
 * Shows confirmation alert for exiting the app.
 */
const exitAlert = () => {
  Alert.alert('Confirm exit', 'Do you want to quit the app?', [
    { text: 'CANCEL', style: 'cancel' },
    {
      text: 'OK',
      onPress: () => {
        BackHandler.exitApp();
      }
    }
  ]);
  return true;
};

export { handleAndroidBackButton, removeAndroidBackButtonHandler, exitAlert };
