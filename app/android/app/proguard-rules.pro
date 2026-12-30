-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }
-dontwarn org.slf4j.**
# Google sign-in is found by name at run time
-if class androidx.credentials.CredentialManager
-keep class androidx.credentials.playservices.** { *; }
