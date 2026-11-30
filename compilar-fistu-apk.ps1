# ==============================================================================
# COMPILADOR NATIVO DO APK ANDROID FISTU BB (FistuBB.apk)
# Empacota www/* em WebView Android nativa e salva o APK assinado em Downloads
# ==============================================================================

$ErrorActionPreference = "Stop"

# Auto-detect Android SDK
$SdkDir = if (Test-Path "$env:LOCALAPPDATA\Android\Sdk") {
    "$env:LOCALAPPDATA\Android\Sdk"
} elseif (Test-Path "$env:LOCALAPPDATA\Programs\NexOS-Android-SDK") {
    "$env:LOCALAPPDATA\Programs\NexOS-Android-SDK"
} elseif ($env:ANDROID_HOME -and (Test-Path $env:ANDROID_HOME)) {
    $env:ANDROID_HOME
} else {
    throw "Android SDK nao encontrado. Instale o Android SDK em %LOCALAPPDATA%\Android\Sdk ou use o workflow GitHub Actions (.github/workflows/build-apk.yml)."
}

# Auto-detect JDK
$JavaBin = if ($env:JAVA_HOME -and (Test-Path "$env:JAVA_HOME\bin\javac.exe")) {
    "$env:JAVA_HOME\bin"
} else {
    $foundJavac = @(
        "C:\Program Files\Microsoft",
        "C:\Program Files\Java",
        "C:\Program Files\Eclipse Adoptium"
    ) | Where-Object { Test-Path $_ } | ForEach-Object {
        Get-ChildItem -Path $_ -Filter "javac.exe" -Recurse -ErrorAction SilentlyContinue
    } | Select-Object -First 1
    if ($foundJavac) { $foundJavac.DirectoryName } else { throw "JDK (javac.exe) nao encontrado." }
}

$env:JAVA_HOME = Split-Path -Parent $JavaBin
$env:PATH = "$JavaBin;$env:PATH"

# Auto-detect Android Build-Tools
$BtDir = Join-Path $SdkDir "build-tools"
$BtFolders = Get-ChildItem -LiteralPath $BtDir -Directory | Sort-Object Name -Descending
if (-not $BtFolders) { throw "Nenhuma pasta em build-tools encontrada." }
$BtBin = $BtFolders[0].FullName

$AsciiRoot = "C:\Users\Public\FistuBB-APK-Build"
$WorkDir = Join-Path $AsciiRoot "project"
$DownloadsDir = Join-Path $env:USERPROFILE "Downloads"
$OutApkDownloads = Join-Path $DownloadsDir "FistuBB.apk"
$ProjectDir = $PSScriptRoot
$OutApkProject = Join-Path $ProjectDir "FistuBB.apk"

Write-Host "======================================================================" -ForegroundColor Cyan
Write-Host " [FISTU BB APK BUILDER] Compilando FistuBB.apk..." -ForegroundColor Cyan
Write-Host " SDK Android      : $SdkDir" -ForegroundColor Cyan
Write-Host " Build-Tools      : $BtBin" -ForegroundColor Cyan
Write-Host " Java JDK         : $JavaBin" -ForegroundColor Cyan
Write-Host " Destino Principal: $OutApkDownloads" -ForegroundColor Yellow
Write-Host "======================================================================" -ForegroundColor Cyan

# Android.jar
$AsciiAndroidJar = Join-Path $AsciiRoot "android.jar"
if (-not (Test-Path -LiteralPath $AsciiAndroidJar)) {
    $PlatDir = Join-Path $SdkDir "platforms"
    $AndroidJarOrig = Get-ChildItem -LiteralPath $PlatDir -Filter "android.jar" -Recurse | Sort-Object FullName -Descending | Select-Object -First 1
    if (-not $AndroidJarOrig) { throw "android.jar nao encontrado em $PlatDir" }
    New-Item -ItemType Directory -Path $AsciiRoot -Force | Out-Null
    Copy-Item -LiteralPath $AndroidJarOrig.FullName -Destination $AsciiAndroidJar -Force
}

# Estrutura de compilacao limpa
Remove-Item -LiteralPath $WorkDir -Recurse -Force -ErrorAction SilentlyContinue
$SrcDir = Join-Path $WorkDir "src\br\com\fistu\bb"
$ResDir = Join-Path $WorkDir "res"
$AssetsDir = Join-Path $WorkDir "assets"
$ObjDir = Join-Path $WorkDir "obj"
$DexDir = Join-Path $WorkDir "dex"
New-Item -ItemType Directory -Path $SrcDir, $ResDir, $AssetsDir, $ObjDir, $DexDir -Force | Out-Null

# [1/5] Assets web
Write-Host "[1/5] Empacotando interface Web (www/*) em assets..." -ForegroundColor Cyan
Copy-Item -Path "$ProjectDir\www\*" -Destination $AssetsDir -Recurse -Force

# [2/5] Mipmaps oficiais Fistu
Write-Host "[2/5] Copiando icones oficiais Fistu..." -ForegroundColor Cyan
Get-ChildItem -Path "$ProjectDir\android\app\src\main\res" -Directory -Filter "mipmap-*" | Where-Object { $_.Name -ne "mipmap-anydpi-v26" } | ForEach-Object {
    Copy-Item -Path $_.FullName -Destination $ResDir -Recurse -Force
}

$Utf8NoBom = [System.Text.UTF8Encoding]::new($false)

$ResValues = Join-Path $ResDir "values"
New-Item -ItemType Directory -Path $ResValues -Force | Out-Null
$StringsXml = @'
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <string name="app_name">Fistu</string>
</resources>
'@
[System.IO.File]::WriteAllText((Join-Path $ResValues "strings.xml"), $StringsXml, $Utf8NoBom)

$ManifestXml = @'
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    package="br.com.fistu.bb"
    android:versionCode="1"
    android:versionName="1.0">

    <uses-sdk
        android:minSdkVersion="22"
        android:targetSdkVersion="34" />

    <uses-permission android:name="android.permission.INTERNET" />
    <uses-permission android:name="android.permission.ACCESS_NETWORK_STATE" />

    <supports-screens
        android:anyDensity="true"
        android:smallScreens="true"
        android:normalScreens="true"
        android:largeScreens="true"
        android:xlargeScreens="false" />

    <application
        android:label="@string/app_name"
        android:icon="@mipmap/ic_launcher"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:theme="@android:style/Theme.NoTitleBar"
        android:hardwareAccelerated="true"
        android:usesCleartextTraffic="true">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:screenOrientation="portrait"
            android:configChanges="orientation|keyboardHidden|keyboard|screenSize|locale|smallestScreenSize|screenLayout|uiMode"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>
</manifest>
'@
[System.IO.File]::WriteAllText((Join-Path $WorkDir "AndroidManifest.xml"), $ManifestXml, $Utf8NoBom)

$MainActivityJava = @'
package br.com.fistu.bb;

import android.app.Activity;
import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

public class MainActivity extends Activity {
    private WebView webView;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        requestWindowFeature(Window.FEATURE_NO_TITLE);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.LOLLIPOP) {
            Window window = getWindow();
            window.addFlags(WindowManager.LayoutParams.FLAG_DRAWS_SYSTEM_BAR_BACKGROUNDS);
            window.setStatusBarColor(Color.parseColor("#1B5E3B"));
            window.setNavigationBarColor(Color.parseColor("#FFFFFF"));
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                View decor = window.getDecorView();
                decor.setSystemUiVisibility(decor.getSystemUiVisibility() | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
            }
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F4F6F9"));
        webView.setOverScrollMode(View.OVER_SCROLL_NEVER);
        webView.setVerticalScrollBarEnabled(false);

        WebSettings ws = webView.getSettings();
        ws.setJavaScriptEnabled(true);
        ws.setDomStorageEnabled(true);
        ws.setDatabaseEnabled(true);
        ws.setAllowFileAccess(true);
        ws.setAllowContentAccess(true);
        ws.setLoadWithOverviewMode(true);
        ws.setUseWideViewPort(true);
        ws.setSupportZoom(false);
        ws.setBuiltInZoomControls(false);
        ws.setDisplayZoomControls(false);
        ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);

        webView.setWebChromeClient(new WebChromeClient());
        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                view.evaluateJavascript("document.body.classList.add('is-android-apk');", null);
            }
        });

        setContentView(webView);
        webView.loadUrl("file:///android_asset/index.html");
    }

    @Override
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "(function(){ return window.handleAndroidBack ? window.handleAndroidBack() : 'exit'; })()",
                new ValueCallback<String>() {
                    @Override
                    public void onReceiveValue(String value) {
                        if (value == null || !value.contains("handled")) {
                            if (webView.canGoBack()) {
                                webView.goBack();
                            } else {
                                MainActivity.super.onBackPressed();
                            }
                        }
                    }
                }
            );
        } else {
            super.onBackPressed();
        }
    }
}
'@
[System.IO.File]::WriteAllText((Join-Path $SrcDir "MainActivity.java"), $MainActivityJava, $Utf8NoBom)

# [3/5] Compilacao aapt2 + javac + d8 + zipalign
Write-Host "[3/5] Compilando recursos e codigo Java..." -ForegroundColor Cyan
$CompiledResZip = Join-Path $WorkDir "compiled_res.zip"
$UnalignedApk   = Join-Path $WorkDir "unaligned.apk"
$AlignedApk     = Join-Path $WorkDir "aligned.apk"
$SignedApk      = Join-Path $AsciiRoot "FistuBB-Release.apk"
$KeystoreFile   = Join-Path $AsciiRoot "fistubb.keystore"

& (Join-Path $BtBin "aapt2.exe") compile --dir $ResDir -o $CompiledResZip
if ($LASTEXITCODE -ne 0) { throw "Falha no aapt2 compile" }

& (Join-Path $BtBin "aapt2.exe") link -o $UnalignedApk `
    -I $AsciiAndroidJar `
    --manifest (Join-Path $WorkDir "AndroidManifest.xml") `
    --min-sdk-version 22 `
    --target-sdk-version 34 `
    -A $AssetsDir `
    --java (Join-Path $WorkDir "src") `
    $CompiledResZip
if ($LASTEXITCODE -ne 0) { throw "Falha no aapt2 link" }

& (Join-Path $JavaBin "javac.exe") -source 1.8 -target 1.8 -encoding UTF-8 `
    -bootclasspath $AsciiAndroidJar `
    -d $ObjDir `
    (Join-Path $SrcDir "MainActivity.java") `
    (Join-Path $SrcDir "R.java")
if ($LASTEXITCODE -ne 0) { throw "Falha no javac" }

$ClassFiles = @(Get-ChildItem -LiteralPath $ObjDir -Filter "*.class" -Recurse | ForEach-Object { $_.FullName })
& (Join-Path $JavaBin "java.exe") -cp (Join-Path $BtBin "lib\d8.jar") com.android.tools.r8.D8 --lib $AsciiAndroidJar --output $DexDir $ClassFiles
if ($LASTEXITCODE -ne 0) { throw "Falha no D8" }

& (Join-Path $JavaBin "jar.exe") -uf $UnalignedApk -C $DexDir classes.dex
if ($LASTEXITCODE -ne 0) { throw "Falha ao injetar classes.dex" }

& (Join-Path $BtBin "zipalign.exe") -f -p 4 $UnalignedApk $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "Falha no zipalign" }

if (-not (Test-Path -LiteralPath $KeystoreFile)) {
    & (Join-Path $JavaBin "keytool.exe") -genkeypair -v `
        -keystore $KeystoreFile `
        -alias fistubbkey `
        -keyalg RSA -keysize 2048 -validity 10000 `
        -storepass fistu123 -keypass fistu123 `
        -dname "CN=FistuBB, OU=Fintech, O=FistuTecnologia, L=RioDeJaneiro, S=RJ, C=BR"
}

Write-Host "[4/5] Assinando digitalmente o APK..." -ForegroundColor Cyan
& (Join-Path $JavaBin "java.exe") -jar (Join-Path $BtBin "lib\apksigner.jar") sign `
    --ks $KeystoreFile `
    --ks-pass pass:fistu123 `
    --key-pass pass:fistu123 `
    --out $SignedApk `
    $AlignedApk
if ($LASTEXITCODE -ne 0) { throw "Falha no apksigner" }

Write-Host "[5/5] Salvando FistuBB.apk..." -ForegroundColor Cyan
Copy-Item -LiteralPath $SignedApk -Destination $OutApkDownloads -Force
Copy-Item -LiteralPath $SignedApk -Destination $OutApkProject -Force

$SizeKB = [math]::Round((Get-Item -LiteralPath $OutApkDownloads).Length / 1KB, 1)
Write-Host "======================================================================" -ForegroundColor Green
Write-Host " SUCESSO! APK salvo em: $OutApkDownloads ($SizeKB KB)" -ForegroundColor Green
Write-Host "======================================================================" -ForegroundColor Green
