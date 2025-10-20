# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# react-native-reanimated
-keep class com.swmansion.reanimated.** { *; }
-keep class com.facebook.react.turbomodule.** { *; }

# Add any project specific keep options here:

# QuickTracking SDK keep rules
-keep class com.umeng.** { *; }
-keep class org.repackage.** { *; }

-keep class com.quick.qt.** { *; }
-keep class rpk.quick.qt.** { *; }

-keepclassmembers class * {
   public <init>(org.json.JSONObject);
}
-keepclassmembers enum * {
    public static **[] values();
    public static ** valueOf(java.lang.String);
}

# Keep R$* if obfuscation removes resource references
-keep public class com.shijunliblib.MyApp.R$* {
    public static final int *;
}
