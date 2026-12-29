plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.plugin.compose")
    id("org.jetbrains.kotlin.plugin.serialization")
    id("io.github.takahirom.roborazzi")
}

// The key and its password come from outside the repository (OOS_KEY, OOS_KEY_PASS). Without them the build is signed with this machine's debug key.
val key: String? = System.getenv("OOS_KEY")
val number = (System.getenv("OOS_BUILD") ?: "1").toInt()

android {
    namespace = "com.officeros"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig {
        applicationId = "in.officeros.app"
        minSdk = 26
        targetSdk = 37
        versionCode = number
        versionName = "0.1.$number"
    }
    signingConfigs {
        if (key != null) create("own") {
            storeFile = file(key); storePassword = System.getenv("OOS_KEY_PASS"); keyAlias = "officeros"; keyPassword = System.getenv("OOS_KEY_PASS")
        }
    }
    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(getDefaultProguardFile("proguard-android-optimize.txt"), "proguard-rules.pro")
            signingConfig = signingConfigs.getByName(if (key != null) "own" else "debug")
        }
        // the file sent to a phone by hand: a separate app, so it never clashes with the one from the Play Store
        create("preview") { initWith(getByName("release")); applicationIdSuffix = ".preview"; matchingFallbacks += "release" }
    }
    buildFeatures { compose = true }
    androidResources { localeFilters += "en" }
    packaging { resources.excludes += listOf("META-INF/*.version", "META-INF/**/LICENSE*", "kotlin/**", "DebugProbesKt.bin") }
    testOptions { unitTests { isIncludeAndroidResources = true; all { it.jvmArgs("-Xmx2g"); it.systemProperty("robolectric.dependency.repo.url", "https://maven-central.storage-download.googleapis.com/maven2") } } }
}

dependencies {
    implementation(platform("androidx.compose:compose-bom:2026.12.00"))
    implementation("androidx.compose.foundation:foundation")
    implementation("androidx.compose.material3:material3")
    implementation("androidx.activity:activity-compose:1.13.1")
    implementation("androidx.navigation3:navigation3-ui:1.2.2")
    implementation("androidx.core:core-splashscreen:1.2.0")
    implementation("androidx.lifecycle:lifecycle-runtime-compose:2.11.1")
    implementation("androidx.profileinstaller:profileinstaller:1.4.1")
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.13.0")
    debugImplementation("androidx.compose.ui:ui-test-manifest")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.18.1")
    testImplementation("androidx.compose.ui:ui-test-junit4")
    testImplementation("io.github.takahirom.roborazzi:roborazzi:1.84.0")
    testImplementation("io.github.takahirom.roborazzi:roborazzi-compose:1.84.0")
}
