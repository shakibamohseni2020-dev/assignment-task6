import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
    ...config,
    name: 'volunteam',
    slug: 'mobile-deploy',
    owner: 'shakibams-team',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    splash: {
        image: './assets/splash.png',
        resizeMode: 'cover',
        backgroundColor: '#031A62',
    },
    updates: {
        fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.shakibamohseni.volunteam',
    infoPlist: {
        ITSAppUsesNonExemptEncryption: false,
         },
    },
    android: {
        package: 'com.shakibamohseni.volunteam',
    },
    web: {
        favicon: './assets/favicon.png',
    },
    plugins: [
        './plugins/withIOSBoostFix',
        [
            'expo-image-picker',
            {
                photosPermission: 'The app accesses your photos to let you add them to events.',
                cameraPermission: 'The app accesses your camera to let you add pictures to events.',
            },
        ],
    ],
    extra: {
        eas: {
            projectId: '4fbdcba1-0d97-4539-ab20-e9deaa90ef9e',
        },
        IMGBB_API_KEY: process.env.IMGBB_API_KEY,
    },
});