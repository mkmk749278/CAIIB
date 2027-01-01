plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.plugin.compose")
    id("org.jetbrains.kotlin.plugin.serialization")
    id("io.github.takahirom.roborazzi")
}

// The key and its password come from outside the repository (OOS_KEY, OOS_KEY_PASS). Without them the build is signed with this machine's debug key.
val key: String? = System.getenv("OOS_KEY")
val number = (System.getenv("OOS_BUILD") ?: "1").toInt()

// Firebase's google-services.json also comes from outside (OOS_FIREBASE). Without it the app is built with no sign-in.
@Suppress("UNCHECKED_CAST") val fire = System.getenv("OOS_FIREBASE")?.let { groovy.json.JsonSlurper().parse(file(it)) as Map<String, Any> }
@Suppress("UNCHECKED_CAST") fun fire(id: String): List<String> {
    val c = (fire?.get("client") as? List<Map<String, Any>>)?.firstOrNull { ((it["client_info"] as Map<String, Any>)["android_client_info"] as? Map<String, Any>)?.get("package_name") == id } ?: return listOf("", "", "", "")
    // the "Web client" stands in the file only once Google is switched on in Firebase; without it the app offers the phone code alone
    val web = (c["oauth_client"] as? List<Map<String, Any>>)?.firstOrNull { "${it["client_type"]}" == "3" }?.get("client_id")?.toString() ?: ""
    return listOf((c["api_key"] as List<Map<String, String>>)[0]["current_key"]!!, (c["client_info"] as Map<String, String>)["mobilesdk_app_id"]!!, (fire!!["project_info"] as Map<String, String>)["project_id"]!!, web)
}
fun com.android.build.api.dsl.VariantDimension.keys(id: String) = fire(id).zip(listOf("FB_KEY", "FB_APP", "FB_PROJECT", "FB_WEB")).forEach { (v, n) -> buildConfigField("String", n, "\"$v\"") }

android {
    namespace = "com.officeros"
    compileSdk { version = release(37) { minorApiLevel = 2 } }
    defaultConfig {
        applicationId = "in.officeros.app"
        minSdk = 26
        targetSdk = 37
        versionCode = number
        versionName = "1.0.$number"
        keys("in.officeros.app")
        manifestPlaceholders["plain"] = "${System.getenv("OOS_GATE")?.startsWith("http:") == true}"  // only the emulator check, against its own machine
        buildConfigField("String", "GATE", "\"${System.getenv("OOS_GATE") ?: "https://officeros-gate.officeros.workers.dev"}\"")
        buildConfigField("String", "CONTENT", "\"${System.getenv("OOS_CONTENT") ?: "https://officeros-gate.officeros.workers.dev/content.json"}\"")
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
        create("preview") { initWith(getByName("release")); applicationIdSuffix = ".preview"; matchingFallbacks += "release"; keys("in.officeros.app.preview") }
    }
    buildFeatures { compose = true; buildConfig = true }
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
    implementation(platform("com.google.firebase:firebase-bom:35.3.0"))
    implementation("com.google.firebase:firebase-auth")
    implementation("androidx.credentials:credentials:1.6.0")
    implementation("androidx.credentials:credentials-play-services-auth:1.6.0")
    implementation("com.google.android.libraries.identity.googleid:googleid:1.2.1")
    implementation("com.android.billingclient:billing:9.2.1")
    listOf("exoplayer", "exoplayer-hls", "ui").forEach { implementation("androidx.media3:media3-$it:1.11.2") }
    debugImplementation("androidx.compose.ui:ui-test-manifest")
    testImplementation("junit:junit:4.13.2")
    testImplementation("org.robolectric:robolectric:4.18.1")
    testImplementation("androidx.compose.ui:ui-test-junit4")
    testImplementation("io.github.takahirom.roborazzi:roborazzi:1.84.0")
    testImplementation("io.github.takahirom.roborazzi:roborazzi-compose:1.84.0")
}
