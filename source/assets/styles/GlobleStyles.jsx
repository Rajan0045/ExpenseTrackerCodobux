import { StyleSheet } from 'react-native';
import { colors } from './Colors';
import { Font } from './FontsFamily';
import {
  dpFont,
  dpHeight,
  dpImageHeight,
  dpImageWidth,
  dpWidth,
} from './Sizes';

const globalStyles = StyleSheet.create({
  main: {
    flex: 1,
    backgroundColor: colors.background,
  },
  Container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    paddingHorizontal: dpWidth(5),
  },
  paddingHorizontal: {
    paddingHorizontal: dpWidth(5)
  },
  image: {
    height: '100%',
    width: '100%',
  },
  flex: {
    flex: 1,
  },
  flexGrow: {
    flexGrow: 1,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  Row: {
    flexDirection: 'row',
  },
  RowCeter: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  Row2: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  LogoView: {
    height: dpImageHeight(65),
    width: dpImageWidth(106),
  },
  LogoImage: {
    height: '100%',
    width: '100%',
    resizeMode: 'contain',
    tintColor: colors.primary,
  },
  HeadText: {
    fontSize: dpFont(28),
    fontFamily: Font.medium,
    color: colors.black,
    marginBottom: dpHeight(1),
  },
  line: {
    width: '100%',
    backgroundColor: colors.border,
    height: dpHeight(0.12),
    marginTop: dpHeight(2.8),
  },
  shadow: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.4,
    shadowRadius: 2,
    elevation: 6,
  },
  errorMsg: {
    fontSize: dpFont(12),
    fontFamily: Font.regular,
    color: colors.red,
  }
});

export default globalStyles;

//------globle style for map----------------->>>
export const customMapStyle = [
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [
      {
        color: '#E5E5E5'
      },
      {
        lightness: 17
      }
    ]
  },
  {
    featureType: 'landscape',
    elementType: 'geometry',
    stylers: [
      {
        color: '#ededed'
      },
      {
        lightness: 20
      }
    ]
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.fill',
    stylers: [
      {
        color: '#fefefe'
      },
      {
        lightness: 30
      }
    ]
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [
      {
        color: '#ffffff'
      },
      {
        lightness: 29
      },
      {
        weight: 0.2
      }
    ]
  },
  {
    featureType: 'road.arterial',
    elementType: 'geometry',
    stylers: [
      {
        color: '#ffffff'
      },
      {
        lightness: 18
      }
    ]
  },
  {
    featureType: 'road.local',
    elementType: 'geometry',
    stylers: [
      {
        color: '#ffffff'
      },
      {
        lightness: 16
      }
    ]
  },
  {
    featureType: 'poi',
    elementType: 'geometry',
    stylers: [
      {
        color: '#f5f5f5'
      },
      {
        lightness: 21
      }
    ]
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [
      {
        color: '#dedede'
      },
      {
        lightness: 21
      }
    ]
  },
  {
    elementType: 'labels.text.stroke',
    stylers: [
      {
        visibility: 'on'
      },
      {
        color: '#ffffff'
      },
      {
        lightness: 16
      }
    ]
  },
  {
    elementType: 'labels.text.fill',
    stylers: [
      {
        saturation: 36
      },
      {
        color: '#000'
      },
      {
        lightness: 40
      }
    ]
  },
  {
    elementType: 'labels.icon',
    stylers: [
      {
        visibility: 'off'
      }
    ]
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [
      {
        color: '#f2f2f2'
      },
      {
        lightness: 19
      }
    ]
  },
  {
    featureType: 'administrative',
    elementType: 'geometry.fill',
    stylers: [
      {
        color: '#fefefe'
      },
      {
        lightness: 20
      }
    ]
  },
  {
    featureType: 'administrative',
    elementType: 'geometry.stroke',
    stylers: [
      {
        color: '#fefefe'
      },
      {
        lightness: 17
      },
      {
        weight: 1.2
      }
    ]
  }
]

