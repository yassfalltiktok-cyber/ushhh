// Réglages natifs après « cap add » : permissions, orientation, textes d'autorisation.
const fs=require('fs'),path=require('path');
const am=path.join(__dirname,'android/app/src/main/AndroidManifest.xml');
if(fs.existsSync(am)){let x=fs.readFileSync(am,'utf8');
  if(!x.includes('android.permission.RECORD_AUDIO'))x=x.replace('<uses-permission android:name="android.permission.INTERNET" />','<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.RECORD_AUDIO" />\n    <uses-permission android:name="android.permission.MODIFY_AUDIO_SETTINGS" />\n    <uses-permission android:name="android.permission.ACCESS_COARSE_LOCATION" />');
  if(!x.includes('android.permission.CAMERA'))x=x.replace('<uses-permission android:name="android.permission.INTERNET" />','<uses-permission android:name="android.permission.INTERNET" />\n    <uses-permission android:name="android.permission.CAMERA" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />');
  if(!x.includes('screenOrientation'))x=x.replace('<activity','<activity\n            android:screenOrientation="portrait"');
  fs.writeFileSync(am,x);console.log('Android ok')}
const pl=path.join(__dirname,'ios/App/App/Info.plist');
if(fs.existsSync(pl)){let x=fs.readFileSync(pl,'utf8');
  const add=(k,v)=>{if(!x.includes('<key>'+k+'</key>'))x=x.replace('<dict>','<dict>\n\t<key>'+k+'</key>\n\t<string>'+v+'</string>')};
  add('NSMicrophoneUsageDescription','ushhh. utilise le micro uniquement quand tu parles à ta coach ou que tu envoies un message vocal. Rien n’est enregistré sans ton action.');
  add('NSSpeechRecognitionUsageDescription','ushhh. transforme ta voix en texte quand tu dictes un message à ta coach.');
  add('NSLocationWhenInUseUsageDescription','ushhh. utilise ta position approximative pour les horaires de prière et la météo de ta séance dehors.');
  add('NSCameraUsageDescription','ushhh. utilise l’appareil photo quand tu le choisis : scanner un code-barres ou un ticket, photographier ton assiette, ta peau ou tes cheveux (glow), tes photos d’évolution, ou envoyer une photo à ton binôme dans le duo.');
  if(!x.includes('ITSAppUsesNonExemptEncryption'))x=x.replace('<dict>','<dict>\n\t<key>ITSAppUsesNonExemptEncryption</key>\n\t<false/>');add('NSPhotoLibraryUsageDescription','ushhh. ouvre tes photos seulement quand tu en choisis une : ton assiette, ta peau ou tes cheveux (glow), un ticket, tes photos d’évolution, ou une photo pour ton binôme dans le duo.');
  x=x.replace(/<key>UISupportedInterfaceOrientations<\/key>\s*<array>[\s\S]*?<\/array>/,'<key>UISupportedInterfaceOrientations</key>\n\t<array>\n\t\t<string>UIInterfaceOrientationPortrait</string>\n\t</array>');
  x=x.replace(/<key>CFBundleDevelopmentRegion<\/key>\s*<string>[^<]*<\/string>/,'<key>CFBundleDevelopmentRegion</key>\n\t<string>fr</string>');
  if(!x.includes('<key>CFBundleLocalizations</key>'))x=x.replace('<dict>','<dict>\n\t<key>CFBundleLocalizations</key>\n\t<array>\n\t\t<string>fr</string>\n\t\t<string>es</string>\n\t\t<string>en</string>\n\t</array>');
  x=x.replace(/\s*<key>UISupportedInterfaceOrientations~ipad<\/key>\s*<array>[\s\S]*?<\/array>/,'');
  fs.writeFileSync(pl,x);console.log('iOS ok')}
// iPhone uniquement (Debug et Release)
const pbx=path.join(__dirname,'ios/App/App.xcodeproj/project.pbxproj');
if(fs.existsSync(pbx)){let p=fs.readFileSync(pbx,'utf8');
  p=p.replace(/TARGETED_DEVICE_FAMILY = "?[0-9,]+"?;/g,'TARGETED_DEVICE_FAMILY = 1;');
  if(!/TARGETED_DEVICE_FAMILY/.test(p))p=p.replace(/(PRODUCT_BUNDLE_IDENTIFIER = [^;]+;)/g,'$1\n\t\t\t\tTARGETED_DEVICE_FAMILY = 1;');
  fs.writeFileSync(pbx,p);console.log('iPhone seul :',(p.match(/TARGETED_DEVICE_FAMILY = 1;/g)||[]).length,'réglages')}
