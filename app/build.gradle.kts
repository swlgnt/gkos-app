import java.io.File

plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
}

val versionNameText = File(rootDir, "version.txt")
    .takeIf { it.exists() }
    ?.readText()
    ?.trim()
    ?.ifEmpty { "1.0.0" }
    ?: "1.0.0"

val buildNumber = System.getenv("BUILD_NUMBER")?.toIntOrNull() ?: 1
val ksPath = System.getenv("GKOS_APP_KEYSTORE_PATH")?.takeIf { it.isNotBlank() && File(it).exists() }

android {
    namespace = "id.gkost.app"
    compileSdk = 35

    defaultConfig {
        applicationId = "id.gkost.app"
        minSdk = 24
        targetSdk = 35
        versionCode = buildNumber
        versionName = versionNameText
    }

    signingConfigs {
        if (ksPath != null) {
            create("release") {
                storeFile = File(ksPath)
                storePassword = System.getenv("GKOS_APP_KEYSTORE_PASSWORD") ?: ""
                keyAlias = System.getenv("GKOS_APP_KEY_ALIAS") ?: ""
                keyPassword = System.getenv("GKOS_APP_KEY_PASSWORD") ?: ""
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            signingConfig = if (ksPath != null) {
                signingConfigs.getByName("release")
            } else {
                signingConfigs.getByName("debug")
            }
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
    kotlinOptions {
        jvmTarget = "17"
    }
}

dependencies {
    implementation("androidx.core:core-ktx:1.15.0")
    implementation("androidx.appcompat:appcompat:1.7.0")
    implementation("androidx.swiperefreshlayout:swiperefreshlayout:1.1.0")
    implementation("androidx.core:core-splashscreen:1.0.1")
    implementation("androidx.webkit:webkit:1.12.1")
}
