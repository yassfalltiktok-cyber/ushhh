// Réglages natifs après « cap add » : permissions, orientation, textes d'autorisation.
const fs=require('fs'),path=require('path');
const am=path.join(__dirname,'android/app/src/main/AndroidManifest.xml');
if(fs.existsSync(am)){let x=fs.readFileSync(am,'utf8');
  if(!x.includes('android.permission.CAMERA'))x=x.replace('<uses-permission android:name="android.permission.INTERNET" />','<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />');
  if(!x.includes('screenOrientation'))x=x.replace('<activity','<activity\n            android:screenOrientation="portrait"');
  fs.writeFileSync(am,x);console.log('Android ok')}
const pl=path.join(__dirname,'ios/App/App/Info.plist');
if(fs.existsSync(pl)){let x=fs.readFileSync(pl,'utf8');
  const add=(k,v)=>{if(!x.includes('<key>'+k+'</key>'))x=x.replace('<dict>','<dict>\n\t<key>'+k+'</key>\n\t<string>'+v+'</string>')};
  add('NSCameraUsageDescription','ushhh. utilise l’appareil photo pour scanner les codes-barres et photographier ton assiette.');
  if(!x.includes('ITSAppUsesNonExemptEncryption'))x=x.replace('<dict>','<dict>\n\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>');add('NSPhotoLibraryUsageDescription','ushhh. accède à tes photos pour analyser une photo de ton assiette.');
  x=x.replace(/<key>UISupportedInterfaceOrientations<\/key>\s*<array>[\s\S]*?<\/array>/,'<key>UISupportedInterfaceOrientations</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>');
  x=x.replace(/<key>CFBundleDevelopmentRegion<\/key>\s*<string>[^<]*<\/string>/,'<key>CFBundleDevelopmentRegion</key>\n\t<string>fr</string>');
  fs.writeFileSync(pl,x);console.log('iOS ok')}
