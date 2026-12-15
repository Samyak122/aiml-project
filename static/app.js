const API = location.port === '5000' ? '' : `http://${location.hostname}:5000`;
const I18N = {
  en: {
    navHome:'Home',navDetect:'Detect',navHistory:'History',navModel:'Model',navAbout:'About',navSignIn:'Sign in',navRegister:'Register',navSignOut:'Sign out',signOutFailed:'Could not sign out. Please try again.',
    footerText:'CropGuard: two-stage crop and disease detection. Supports 7 crops. Results guide field checks and do not replace an agronomist.',
    pageHomeTitle:'CropGuard: crop and disease detection',pageDetectTitle:'Detect: CropGuard',pageHistoryTitle:'History: CropGuard',pageModelTitle:'Model: CropGuard',pageAboutTitle:'About: CropGuard',
    heroTitle:'Know your crop.\nSpot disease early.',heroIntro:'Upload a leaf photo. CropGuard confirms it is one of 7 supported crops before any disease is predicted, so you never get a confident answer for the wrong plant.',detectDisease:'Detect disease',testResults:'See test results',sampleScan:'Sample leaf scan',sampleLeafAlt:'Tomato leaf with early blight spots',sampleCrop:'Crop: Tomato',sampleDisease:'Disease: Early blight',unknownGate:'Unknown crops stop before the disease check',sampleLabel:'Sample scan',
    homeWhyTitle:'Built to avoid wrong answers',homeWhyLead:'Most detectors classify every photo they receive. This one refuses photos it cannot recognise.',acceptedTitle:'Accepted',acceptedBody:'5,100 of 5,350 supported-crop photos passed the crop check.',acceptedAccuracyTitle:'Accuracy on accepted',acceptedAccuracyBody:'Every accepted photo was assigned the right crop.',unsupportedRejectedTitle:'Unsupported rejected',unsupportedRejectedBody:'329 of 360 photos of other crops were labelled Unknown.',supportedCropsTitle:'Supported crops',supportedCropsList:'Soybean, Corn (maize), Grape, Tomato, Potato, Bell pepper and Strawberry.',aboutProject:'About the project',
    detectHeading:'Detect a disease',detectLead:'Take a clear, close photo of one leaf. JPG, PNG or WebP, up to 10 MB.',dropPhoto:'Drop a leaf photo here',orChooseFile:'or click to choose a file',analysePhoto:'Analyse photo',resultWaiting:'Your result will appear here.',
    historyHeading:'Scan history',historyLead:'Saved in this browser only.',totalScans:'Total scans',analysed:'Analysed',rejectedUnknown:'Rejected as Unknown',time:'Time',file:'File',crop:'Crop',disease:'Disease',outcome:'Outcome',clearHistory:'Clear history',
    modelHeading:'How the model performs',modelLead:'Crop identification uses MobileNetV2 transfer learning. A photo is rejected when the model is not confident enough or when its features sit too far from the known crops.',supportedTestCount:'Supported crops: 5,350 photos',acceptanceRate:'Acceptance rate 95.33% (5,100 accepted)',acceptedAccuracy:'Accuracy among accepted: 100%',unsupportedTestCount:'Unsupported crops: 360 photos',rejectionRate:'Rejection rate 91.39% (329 rejected)',falseAcceptNote:'31 unsupported photos were wrongly accepted. Treat results on unusual plants with care.',diseaseClassifierHeading:'Disease classifier',diseaseClassifierLead:'After the crop check passes, a ResNet18 model trained on 29 crop and disease classes picks the disease, comparing only the classes of the detected crop.',validationAccuracyTitle:'Validation accuracy',validationAccuracyBody:'At the best training epoch (epoch 12).',macroF1Title:'Macro F1',macroF1Body:'Average over all 29 classes, so rarer diseases count equally.',classesTitle:'Classes',classesBody:'Disease and healthy classes for the 7 supported crops.',
    aboutHeading:'About CropGuard',aboutLead:'CropGuard checks the crop before it checks the disease, so only supported crops reach the disease classifier.',cropSoybean:'Soybean',cropCorn:'Corn (maize)',cropGrape:'Grape',cropTomato:'Tomato',cropPotato:'Potato',cropPepper:'Bell pepper',cropStrawberry:'Strawberry',helpHeading:'Find help near you',helpLead:'Search for a Krishi Vigyan Kendra, agriculture shop or soil testing lab on Google Maps.',whatToFind:'What to find',mapKvk:'Krishi Vigyan Kendra',mapAgriShop:'Agriculture input shop',mapSoilLab:'Soil testing laboratory',mapAgriOffice:'Agriculture office',placePlaceholder:'Village, city or pin code',placeLabel:'Place',search:'Search',useLocation:'Use my location',googleMapTitle:'Google Map',openMaps:'Open in Google Maps',contactHeading:'Contact',nameLabel:'Name',messageLabel:'Message',sendMessage:'Send message',languageLabel:'Language',themeNight:'Night mode',themeDay:'Day mode',themeNightAria:'Switch to night mode',themeDayAria:'Switch to day mode',
    checkingProgress:'Checking the crop, then the disease...',invalidPhoto:'Use a JPG, PNG or WebP photo.',photoTooLarge:'Photo is over 10 MB. Choose a smaller one.',couldNotVerifyCrop:'Could not verify crop',cropNotSupported:'Crop not supported',closestCrop:'Closest crop match',confidence:'confidence',cropCheckSkipped:'Crop check did not pass, so disease detection was skipped. Try a clear, close photo of one leaf.',supportedLabel:'Supported crops',healthyLeaf:'Healthy leaf',cropConfidence:'Crop confidence',diseaseConfidence:'Disease confidence',lowDiseaseConfidence:'Low disease confidence. Retake a clear, close photo of one leaf.',otherPossibilities:'Other possibilities',couldNotAnalyse:'Could not analyse the photo',emptyHistory:'No scans yet. Open Detect and upload a leaf photo.',outcomeAnalysed:'Analysed',outcomeRejected:'Rejected',notChecked:'Not checked',unknownCrop:'Unknown',rows:'Showing scan history',clearConfirm:'Clear history',messageNotSent:'Message noted. This demo form does not send email yet.',noGeolocation:'Your browser cannot share location. Type a village or city instead.',findingLocation:'Finding your location...',locationFailed:'Could not get your location. Type a village or city instead.',openDetect:'Open Detect and upload a leaf photo.',
    rejectionDistance:'Image rejected: unusual feature distance.',rejectionLowConfidence:'Image rejected: low confidence.',rejectionBoth:'Image rejected: low confidence and unusual feature distance.',
    diseaseHealthy:'Healthy',diseaseCommonRust:'Common rust',diseaseCercospora:'Cercospora leaf spot / Gray leaf spot',diseaseNorthernBlight:'Northern Leaf Blight',diseaseBlackRot:'Black rot',diseaseEsca:'Esca (Black Measles)',diseaseLeafBlight:'Leaf blight (Isariopsis Leaf Spot)',diseaseBacterialSpot:'Bacterial spot',diseaseEarlyBlight:'Early blight',diseaseLateBlight:'Late blight',diseaseFrogEye:'Frog eye leaf spot',diseaseMosaic:'Mosaic',diseaseRust:'Rust',diseaseSeptoriaBrown:'Septoria brown spot',diseaseLeafScorch:'Leaf scorch',diseaseLeafMold:'Leaf Mold',diseaseSeptoria:'Septoria leaf spot',diseaseTargetSpot:'Target Spot',diseaseYellowCurl:'Tomato Yellow Leaf Curl Virus',diseaseTomatoMosaic:'Tomato mosaic virus',
    reportDownloadFailed:'Could not create the PDF. Please try again.',
    cropUnknown:'Unknown',cropNotChecked:'Not checked',downloadPdf:'Download PDF',savePdfHint:'In the print window, choose “Save as PDF”.',reportTitle:'CropGuard Leaf Health Report',reportSubtitle:'AI-assisted crop and disease screening',reportImage:'Uploaded leaf photo',reportSummary:'Prediction summary',reportCrop:'Detected crop',reportDisease:'Predicted disease',reportCropConfidence:'Crop confidence',reportDiseaseConfidence:'Disease confidence',reportAlternatives:'Top model predictions',reportFile:'Uploaded file',reportTime:'Report date and time',reportDisclaimer:'This is an AI estimate based on one image, not a laboratory diagnosis. Image quality and field conditions can affect the result. Confirm with a local agricultural expert before making treatment decisions.',reportPrint:'Print / Save as PDF',reportPopupBlocked:'The report window was blocked. Allow pop-ups for this site and try again.'
  },
  mr: {
    navHome:'मुख्यपृष्ठ',navDetect:'रोग ओळखा',navHistory:'इतिहास',navModel:'मॉडेल',navAbout:'माहिती',navSignIn:'साइन इन',navRegister:'नोंदणी',navSignOut:'साइन आउट',signOutFailed:'साइन आउट करता आले नाही. कृपया पुन्हा प्रयत्न करा.',
    footerText:'क्रॉपगार्ड: पीक आणि रोग ओळखण्याची दोन-टप्प्यांची प्रणाली. ७ पिकांना समर्थन. निकाल शेतातील तपासणीसाठी मार्गदर्शक आहेत; कृषी तज्ज्ञांचा पर्याय नाहीत.',
    pageHomeTitle:'क्रॉपगार्ड: पीक आणि रोग ओळख',pageDetectTitle:'रोग ओळखा: क्रॉपगार्ड',pageHistoryTitle:'इतिहास: क्रॉपगार्ड',pageModelTitle:'मॉडेल: क्रॉपगार्ड',pageAboutTitle:'क्रॉपगार्डविषयी',
    heroTitle:'पीक ओळखा.\nरोग वेळीच ओळखा.',heroIntro:'पानाचा फोटो अपलोड करा. रोग सांगण्यापूर्वी क्रॉपगार्ड फोटो ७ समर्थित पिकांपैकी आहे का ते तपासते, त्यामुळे चुकीच्या पिकासाठी खात्रीशीर वाटणारा निकाल दिला जात नाही.',detectDisease:'रोग ओळखा',testResults:'चाचणीचे निकाल पहा',sampleScan:'पानाच्या फोटोचे उदाहरण',sampleLeafAlt:'अर्ली ब्लाइटचे डाग असलेले टोमॅटोचे पान',sampleCrop:'पीक: टोमॅटो',sampleDisease:'रोग: अर्ली ब्लाइट',unknownGate:'अज्ञात पीक असल्यास रोग तपासणी होत नाही',sampleLabel:'नमुना तपासणी',
    homeWhyTitle:'चुकीचे उत्तर टाळण्यासाठी तयार',homeWhyLead:'बहुतेक प्रणाली प्रत्येक फोटोचे वर्गीकरण करतात. ही प्रणाली ओळखता न येणारे फोटो नाकारते.',acceptedTitle:'स्वीकारलेले',acceptedBody:'समर्थित पिकांच्या ५,३५० फोटोंपैकी ५,१०० फोटो पीक तपासणीत स्वीकारले.',acceptedAccuracyTitle:'स्वीकारलेल्या फोटोंची अचूकता',acceptedAccuracyBody:'स्वीकारलेल्या प्रत्येक फोटोला योग्य पीक दिले गेले.',unsupportedRejectedTitle:'असमर्थित फोटो नाकारले',unsupportedRejectedBody:'इतर पिकांच्या ३६० फोटोंपैकी ३२९ फोटो अज्ञात म्हणून नाकारले.',supportedCropsTitle:'समर्थित पिके',supportedCropsList:'सोयाबीन, मका, द्राक्ष, टोमॅटो, बटाटा, ढोबळी मिरची आणि स्ट्रॉबेरी.',aboutProject:'प्रकल्पाविषयी',
    detectHeading:'पिकाचा रोग ओळखा',detectLead:'एका पानाचा स्पष्ट, जवळून फोटो घ्या. JPG, PNG किंवा WebP; कमाल १० MB.',dropPhoto:'पानाचा फोटो येथे टाका',orChooseFile:'किंवा फाइल निवडण्यासाठी क्लिक करा',analysePhoto:'फोटो तपासा',resultWaiting:'तुमचा निकाल येथे दिसेल.',
    historyHeading:'फोटो तपासणीचा इतिहास',historyLead:'हा इतिहास फक्त या ब्राउझरमध्ये जतन होतो.',totalScans:'एकूण तपासण्या',analysed:'तपासलेले',rejectedUnknown:'अज्ञात म्हणून नाकारलेले',time:'वेळ',file:'फाइल',crop:'पीक',disease:'रोग',outcome:'निकाल',clearHistory:'इतिहास पुसा',
    modelHeading:'मॉडेलची कामगिरी',modelLead:'पीक ओळखण्यासाठी MobileNetV2 transfer learning वापरले आहे. खात्री कमी असल्यास किंवा फोटोची वैशिष्ट्ये ओळखीच्या पिकांपेक्षा खूप वेगळी असल्यास फोटो नाकारला जातो.',supportedTestCount:'समर्थित पिके: ५,३५० फोटो',acceptanceRate:'स्वीकृती दर ९५.३३% (५,१०० स्वीकारले)',acceptedAccuracy:'स्वीकारलेल्या फोटोंमधील अचूकता: १००%',unsupportedTestCount:'असमर्थित पिके: ३६० फोटो',rejectionRate:'नकार दर ९१.३९% (३२९ नाकारले)',falseAcceptNote:'३१ असमर्थित फोटो चुकीने स्वीकारले गेले. अनोख्या पिकांवरील निकाल काळजीपूर्वक वापरा.',diseaseClassifierHeading:'रोग ओळखणारे मॉडेल',diseaseClassifierLead:'पीक तपासणी यशस्वी झाल्यावर, २९ पीक व रोग वर्गांवर प्रशिक्षित ResNet18 मॉडेल फक्त त्या पिकाशी संबंधित वर्ग तपासून रोग ओळखते.',validationAccuracyTitle:'Validation अचूकता',validationAccuracyBody:'प्रशिक्षणातील सर्वोत्तम टप्प्यावर (टप्पा १२).',macroF1Title:'Macro F1',macroF1Body:'सर्व २९ वर्गांची सरासरी; दुर्मिळ रोगांनाही समान महत्त्व.',classesTitle:'वर्ग',classesBody:'७ समर्थित पिकांसाठी निरोगी आणि रोगग्रस्त वर्ग.',
    aboutHeading:'क्रॉपगार्डविषयी',aboutLead:'क्रॉपगार्ड रोग तपासण्यापूर्वी पीक तपासते. त्यामुळे फक्त समर्थित पिके रोग ओळखणाऱ्या मॉडेलपर्यंत जातात.',cropSoybean:'सोयाबीन',cropCorn:'मका',cropGrape:'द्राक्ष',cropTomato:'टोमॅटो',cropPotato:'बटाटा',cropPepper:'ढोबळी मिरची',cropStrawberry:'स्ट्रॉबेरी',helpHeading:'जवळची मदत शोधा',helpLead:'Google Maps वर कृषी विज्ञान केंद्र, कृषी सेवा दुकान किंवा माती परीक्षण प्रयोगशाळा शोधा.',whatToFind:'काय शोधायचे',mapKvk:'कृषी विज्ञान केंद्र',mapAgriShop:'कृषी निविष्ठा दुकान',mapSoilLab:'माती परीक्षण प्रयोगशाळा',mapAgriOffice:'कृषी कार्यालय',placePlaceholder:'गाव, शहर किंवा पिन कोड',placeLabel:'ठिकाण',search:'शोधा',useLocation:'माझे ठिकाण वापरा',googleMapTitle:'Google नकाशा',openMaps:'Google Maps मध्ये उघडा',contactHeading:'संपर्क',nameLabel:'नाव',messageLabel:'संदेश',sendMessage:'संदेश पाठवा',languageLabel:'भाषा',themeNight:'रात्रीची थीम',themeDay:'दिवसाची थीम',themeNightAria:'रात्रीची थीम सुरू करा',themeDayAria:'दिवसाची थीम सुरू करा',
    checkingProgress:'आधी पीक, मग रोग तपासत आहे...',invalidPhoto:'JPG, PNG किंवा WebP फोटो वापरा.',photoTooLarge:'फोटो १० MB पेक्षा मोठा आहे. लहान फाइल निवडा.',couldNotVerifyCrop:'पीक निश्चित करता आले नाही',cropNotSupported:'हे पीक समर्थित नाही',closestCrop:'सर्वात जवळचा पीक अंदाज',confidence:'विश्वास पातळी',cropCheckSkipped:'पीक तपासणी यशस्वी झाली नाही, त्यामुळे रोग तपासला नाही. एका पानाचा स्पष्ट, जवळून फोटो वापरून पहा.',supportedLabel:'समर्थित पिके',healthyLeaf:'निरोगी पान',cropConfidence:'पीक ओळखीची खात्री',diseaseConfidence:'रोग ओळखीची खात्री',lowDiseaseConfidence:'रोग ओळखीची खात्री कमी आहे. एका पानाचा स्पष्ट, जवळून फोटो पुन्हा घ्या.',otherPossibilities:'इतर शक्यता',couldNotAnalyse:'फोटो तपासता आला नाही',emptyHistory:'अजून तपासण्या नाहीत. रोग ओळखा पान उघडून पानाचा फोटो अपलोड करा.',outcomeAnalysed:'तपासले',outcomeRejected:'नाकारले',notChecked:'तपासले नाही',unknownCrop:'अज्ञात',rows:'तपासणीचा इतिहास',clearConfirm:'इतिहास पुसा',messageNotSent:'संदेश नोंदवला. या नमुना फॉर्ममधून ईमेल पाठवला जात नाही.',noGeolocation:'तुमचा ब्राउझर ठिकाण शेअर करू शकत नाही. गाव किंवा शहर लिहा.',findingLocation:'तुमचे ठिकाण शोधत आहे...',locationFailed:'ठिकाण मिळाले नाही. गाव किंवा शहर लिहा.',openDetect:'रोग ओळखा पान उघडून पानाचा फोटो अपलोड करा.',
    rejectionDistance:'फोटो नाकारला: त्याची वैशिष्ट्ये प्रशिक्षित नमुन्यांपेक्षा खूप वेगळी आहेत.',rejectionLowConfidence:'फोटो नाकारला: पीक ओळखीची खात्री कमी आहे.',rejectionBoth:'फोटो नाकारला: पीक ओळखीची खात्री कमी आहे आणि वैशिष्ट्ये प्रशिक्षित नमुन्यांपेक्षा वेगळी आहेत.',
    diseaseHealthy:'निरोगी',diseaseCommonRust:'कॉमन रस्ट',diseaseCercospora:'सेरकोस्पोरा लीफ स्पॉट / ग्रे लीफ स्पॉट',diseaseNorthernBlight:'नॉर्दर्न लीफ ब्लाइट',diseaseBlackRot:'ब्लॅक रॉट',diseaseEsca:'एस्का (ब्लॅक मिजल्स)',diseaseLeafBlight:'लीफ ब्लाइट (इसारिओप्सिस लीफ स्पॉट)',diseaseBacterialSpot:'बॅक्टेरियल स्पॉट',diseaseEarlyBlight:'अर्ली ब्लाइट (लवकर येणारा करपा)',diseaseLateBlight:'लेट ब्लाइट (उशिरा येणारा करपा)',diseaseFrogEye:'फ्रॉग-आय लीफ स्पॉट',diseaseMosaic:'मोझॅक',diseaseRust:'रस्ट (गंज रोग)',diseaseSeptoriaBrown:'सेप्टोरिया तपकिरी डाग',diseaseLeafScorch:'लीफ स्कॉर्च (पान करपणे)',diseaseLeafMold:'लीफ मोल्ड',diseaseSeptoria:'सेप्टोरिया लीफ स्पॉट',diseaseTargetSpot:'टार्गेट स्पॉट',diseaseYellowCurl:'टोमॅटो यलो लीफ कर्ल विषाणू',diseaseTomatoMosaic:'टोमॅटो मोझॅक विषाणू',
    reportDownloadFailed:'PDF तयार करता आला नाही. कृपया पुन्हा प्रयत्न करा.',
    cropUnknown:'अज्ञात',cropNotChecked:'तपासले नाही',downloadPdf:'PDF डाउनलोड करा',savePdfHint:'प्रिंट विंडोमध्ये “Save as PDF” निवडा.',reportTitle:'क्रॉपगार्ड पान आरोग्य अहवाल',reportSubtitle:'AI-आधारित पीक आणि रोग तपासणी',reportImage:'अपलोड केलेला पानाचा फोटो',reportSummary:'अंदाजाचा सारांश',reportCrop:'ओळखलेले पीक',reportDisease:'अंदाजित रोग',reportCropConfidence:'पीक ओळखीची खात्री',reportDiseaseConfidence:'रोग ओळखीची खात्री',reportAlternatives:'मॉडेलचे प्रमुख अंदाज',reportFile:'अपलोड केलेली फाइल',reportTime:'अहवालाची तारीख आणि वेळ',reportDisclaimer:'हा एका फोटोवर आधारित AI अंदाज आहे; प्रयोगशाळेतील निदान नाही. फोटोची गुणवत्ता आणि शेतातील परिस्थितीमुळे निकाल बदलू शकतो. उपचाराचा निर्णय घेण्यापूर्वी स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.',reportPrint:'प्रिंट करा / PDF म्हणून जतन करा',reportPopupBlocked:'अहवालाची विंडो उघडली नाही. या साइटसाठी pop-up परवानगी द्या आणि पुन्हा प्रयत्न करा.'
  }
};
let lang = localStorage.getItem('cg-lang') === 'mr' ? 'mr' : 'en';
let theme = localStorage.getItem('cg-theme') === 'night' ? 'night' : 'day';
const t = key => I18N[lang][key] || I18N.en[key] || key;
Object.assign(I18N.en, {
  cropOverview:'About this crop',
  whyItHappens:'Why it may happen',
  precautions:'Precautions',
  diagnosisCaution:'This is an AI image screening, not a confirmed diagnosis. Similar symptoms can have different causes; check with a local agricultural expert before treatment.',
  cameraUse:'Use camera',
  cameraCapture:'Capture photo',
  cameraStop:'Stop camera',
  cameraStarting:'Starting camera…',
  cameraReady:'Camera is ready. Frame a leaf and capture a photo.',
  cameraCaptured:'Photo captured. Press Analyse photo to continue.',
  cameraStopped:'Camera stopped.',
  cameraUnsupported:'Camera access is unavailable here. Use localhost or HTTPS and check your browser settings.',
  cameraPermissionDenied:'Camera permission was denied. Allow camera access in your browser settings and try again.',
  cameraUnavailable:'No camera was found. Connect a camera or upload a photo instead.',
  cameraStartFailed:'Could not start the camera. Check that it is not being used by another app.',
  cameraNotReady:'Wait for the live preview, then try capturing again.',
  cameraCaptureFailed:'Could not capture a photo. Try again or upload an image.',
  weatherPrivacy:'When the camera starts, CropGuard asks for location permission and sends coordinates to Open-Meteo to retrieve local weather. Weather is context only and does not change the image diagnosis.',
  weatherLoading:'Checking local weather…',
  weatherReady:'Local weather is ready and will appear with the scan result.',
  weatherLocationUnsupported:'Location access is unavailable in this browser. You can still scan the leaf.',
  weatherLocationDenied:'Location permission was denied. You can still scan the leaf without weather context.',
  weatherLocationUnavailable:'Could not determine your location. You can still scan the leaf without weather context.',
  weatherUnavailable:'Could not load local weather. You can still scan the leaf.',
  weatherCardTitle:'Local weather context',
  weatherLocationLabel:'Conditions near your location',
  weatherCondition:'Conditions',
  weatherTemperature:'Temperature',
  weatherHumidity:'Humidity',
  weatherRainNow:'Rain now',
  weatherRainToday:'Forecast rain today',
  weatherRainChance:'Rain chance today',
  weatherContextWet:'Humidity or rain may keep leaves wet and can favour some plant diseases. This is general weather context, not a crop-specific disease prediction.',
  weatherContextDry:'This weather snapshot shows no strong humidity or rain signal. Disease can still occur, and field conditions may differ.',
  weatherDisclaimer:'Weather is not a diagnosis and does not change the image-based result. Confirm crop risks with a local agricultural expert.',
  weatherNoValue:'Not available',
  weatherUnknown:'Unclassified conditions',
  weatherProvider:'Weather data: Open-Meteo'
});
Object.assign(I18N.mr, {
  cropOverview:'या पिकाविषयी',
  whyItHappens:'असे का होऊ शकते?',
  precautions:'काळजी व प्रतिबंध',
  diagnosisCaution:'हा AI फोटोवर आधारित प्राथमिक अंदाज आहे, निश्चित निदान नाही. सारखी लक्षणे वेगवेगळ्या कारणांनी दिसू शकतात; उपचारापूर्वी स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.',
  cameraUse:'कॅमेरा वापरा',
  cameraCapture:'फोटो काढा',
  cameraStop:'कॅमेरा बंद करा',
  cameraStarting:'कॅमेरा सुरू होत आहे…',
  cameraReady:'कॅमेरा सुरू आहे. पान फ्रेममध्ये घेऊन फोटो काढा.',
  cameraCaptured:'फोटो काढला. पुढे जाण्यासाठी फोटो तपासा दाबा.',
  cameraStopped:'कॅमेरा बंद केला.',
  cameraUnsupported:'येथे कॅमेरा उपलब्ध नाही. localhost किंवा HTTPS वापरा आणि ब्राउझर सेटिंग तपासा.',
  cameraPermissionDenied:'कॅमेऱ्याची परवानगी नाकारली. ब्राउझर सेटिंगमध्ये परवानगी देऊन पुन्हा प्रयत्न करा.',
  cameraUnavailable:'कॅमेरा आढळला नाही. कॅमेरा जोडा किंवा फोटो अपलोड करा.',
  cameraStartFailed:'कॅमेरा सुरू करता आला नाही. तो दुसऱ्या अॅपमध्ये वापरला जात नाही याची खात्री करा.',
  cameraNotReady:'लाईव्ह पूर्वदृश्य सुरू होईपर्यंत थांबा आणि पुन्हा फोटो काढा.',
  cameraCaptureFailed:'फोटो काढता आला नाही. पुन्हा प्रयत्न करा किंवा फोटो अपलोड करा.',
  weatherPrivacy:'कॅमेरा सुरू केल्यावर क्रॉपगार्ड ठिकाणाची परवानगी मागेल आणि स्थानिक हवामानासाठी निर्देशांक Open-Meteo कडे पाठवेल. हवामान फक्त संदर्भासाठी आहे; त्यामुळे फोटोवर आधारित निदान बदलत नाही.',
  weatherLoading:'तुमच्या ठिकाणचे हवामान तपासत आहे…',
  weatherReady:'स्थानिक हवामान मिळाले आहे; तपासणीच्या निकालासोबत दिसेल.',
  weatherLocationUnsupported:'या ब्राउझरमध्ये ठिकाणाची सुविधा उपलब्ध नाही. तरीही पानाची तपासणी करू शकता.',
  weatherLocationDenied:'ठिकाणाची परवानगी नाकारली. हवामानाच्या संदर्भाशिवायही पानाची तपासणी करू शकता.',
  weatherLocationUnavailable:'तुमचे ठिकाण मिळाले नाही. हवामानाच्या संदर्भाशिवायही पानाची तपासणी करू शकता.',
  weatherUnavailable:'स्थानिक हवामान मिळाले नाही. तरीही पानाची तपासणी करू शकता.',
  weatherCardTitle:'स्थानिक हवामानाचा संदर्भ',
  weatherLocationLabel:'तुमच्या ठिकाणाजवळील परिस्थिती',
  weatherCondition:'हवामान',
  weatherTemperature:'तापमान',
  weatherHumidity:'आर्द्रता',
  weatherRainNow:'सध्या पाऊस',
  weatherRainToday:'आजचा अंदाजित पाऊस',
  weatherRainChance:'आज पावसाची शक्यता',
  weatherContextWet:'आर्द्रता किंवा पावसामुळे पाने ओली राहू शकतात आणि काही रोगांचा प्रसार वाढू शकतो. हा सर्वसाधारण हवामान संदर्भ आहे; पिकानुसार रोगाचा अंदाज नाही.',
  weatherContextDry:'या हवामान नोंदीत आर्द्रता किंवा पावसाचा ठळक संकेत नाही. तरीही रोग असू शकतो आणि शेतातील परिस्थिती वेगळी असू शकते.',
  weatherDisclaimer:'हवामान हे निदान नाही आणि फोटोवर आधारित निकाल बदलत नाही. पिकाच्या धोक्याबाबत स्थानिक कृषी तज्ज्ञांचा सल्ला घ्या.',
  weatherNoValue:'उपलब्ध नाही',
  weatherUnknown:'हवामानाचे वर्गीकरण उपलब्ध नाही',
  weatherProvider:'हवामान माहिती: Open-Meteo'
});
Object.assign(I18N.en, {
  pageModelTitle:'How CropGuard works',
  modelPageEyebrow:'Inside CropGuard',
  modelPageTitle:'Two checks. One clearer result.',
  modelPageIntro:'CropGuard confirms the crop before screening for disease, so unsupported or unfamiliar leaves are stopped early.',
  modelFlowLabel:'THE IMAGE JOURNEY',
  modelFlowPhoto:'Leaf photo',
  modelFlowPhotoText:'One clear, close image',
  modelFlowCrop:'Crop check',
  modelFlowCropText:'MobileNetV2 · 7 crops',
  modelFlowDisease:'Disease screen',
  modelFlowDiseaseText:'ResNet18 · 29 classes',
  modelArchitectureKicker:'THE TWO-STAGE PIPELINE',
  modelArchitectureTitle:'Each model has one focused job.',
  modelArchitectureLead:'The disease model only runs after the crop check accepts the photo.',
  modelCropTag:'Crop recognition',
  modelCropTitle:'First, confirm the plant.',
  modelCropCopy:'MobileNetV2 extracts visual features and identifies one of CropGuard’s seven supported crops.',
  modelArchitectureLabel:'Architecture',
  modelCropCountLabel:'Crop classes',
  modelCropGateTitle:'A built-in rejection gate',
  modelCropGateCopy:'Low confidence (below 0.80) or unusual image features return “Unknown”. Disease screening is skipped for rejected photos.',
  modelDiseaseTag:'Disease screening',
  modelDiseaseTitle:'Then, check the leaf.',
  modelDiseaseCopy:'ResNet18, initialized with ImageNet weights, screens 29 disease and healthy-leaf classes. It compares only labels for the crop identified in stage one.',
  modelDiseaseCountLabel:'Disease / healthy classes',
  modelResultTitle:'A crop-specific result',
  modelResultCopy:'See the leading prediction and up to two alternatives with confidence scores to guide a closer field check.',
  modelSupportedKicker:'BUILT FOR THESE CROPS',
  modelSupportedTitle:'Seven crops. One careful first check.',
  modelSupportedLead:'CropGuard only proceeds to disease screening when the photo matches one of these supported crops.',
  modelTrustTitle:'A helpful screening tool—not a final diagnosis.',
  modelTrustCopy:'Lighting, blur, leaf age and field conditions can affect image results. Use one clear photo of a single leaf, and confirm suspected disease with a local agricultural expert before treatment.',
  modelTryButton:'Try a leaf scan'
});
Object.assign(I18N.mr, {
  pageModelTitle:'क्रॉपगार्ड कसे काम करते',
  modelPageEyebrow:'क्रॉपगार्डची ओळख',
  modelPageTitle:'दोन टप्पे. पीक आणि रोगाची अधिक नेमकी तपासणी.',
  modelPageIntro:'रोग तपासण्यापूर्वी क्रॉपगार्ड पिकाची खात्री करते. त्यामुळे असमर्थित किंवा ओळखता न येणारी पाने सुरुवातीलाच नाकारली जातात.',
  modelFlowLabel:'फोटोचा प्रवास',
  modelFlowPhoto:'पानाचा फोटो',
  modelFlowPhotoText:'एका पानाचा स्पष्ट, जवळून फोटो',
  modelFlowCrop:'पीक तपासणी',
  modelFlowCropText:'MobileNetV2 · ७ पिके',
  modelFlowDisease:'रोग तपासणी',
  modelFlowDiseaseText:'ResNet18 · २९ वर्ग',
  modelArchitectureKicker:'दोन टप्प्यांची प्रक्रिया',
  modelArchitectureTitle:'प्रत्येक मॉडेलचे काम वेगळे.',
  modelArchitectureLead:'पीक तपासणी फोटो स्वीकारल्यानंतरच रोग ओळखणारे मॉडेल चालते.',
  modelCropTag:'पीक ओळख',
  modelCropTitle:'पहिले, पीक निश्चित करा.',
  modelCropCopy:'MobileNetV2 फोटोतील वैशिष्ट्ये तपासून क्रॉपगार्डच्या सात समर्थित पिकांपैकी पीक ओळखते.',
  modelArchitectureLabel:'मॉडेल रचना',
  modelCropCountLabel:'पीक वर्ग',
  modelCropGateTitle:'अविश्वसनीय फोटो नाकारण्याची तपासणी',
  modelCropGateCopy:'विश्वास पातळी ०.८० पेक्षा कमी असल्यास किंवा फोटोची वैशिष्ट्ये असामान्य असल्यास निकाल “अज्ञात” येतो. अशा फोटोसाठी रोग तपासणी होत नाही.',
  modelDiseaseTag:'रोग तपासणी',
  modelDiseaseTitle:'मग, पान तपासा.',
  modelDiseaseCopy:'ImageNet वर पूर्वप्रशिक्षित ResNet18 मॉडेल २९ रोग आणि निरोगी पानांच्या वर्गांची तपासणी करते. ते फक्त पहिल्या टप्प्यात ओळखलेल्या पिकाचे वर्ग पाहते.',
  modelDiseaseCountLabel:'रोग / निरोगीपणाचे वर्ग',
  modelResultTitle:'ओळखलेल्या पिकानुसार निकाल',
  modelResultCopy:'मुख्य अंदाजासोबत जवळचे दोन पर्यायी अंदाज आणि त्यांची विश्वास पातळी पाहून शेतात अधिक तपासणी करा.',
  modelSupportedKicker:'या पिकांसाठी तयार',
  modelSupportedTitle:'सात पिके. आधी एक खात्रीची तपासणी.',
  modelSupportedLead:'फोटो समर्थित पिकांपैकी असल्याची खात्री झाल्यावरच रोग तपासणी सुरू होते.',
  modelTrustTitle:'उपयुक्त प्राथमिक तपासणी—अंतिम निदान नव्हे.',
  modelTrustCopy:'प्रकाश, अस्पष्टता, पानाचे वय आणि शेतातील परिस्थितीमुळे निकाल बदलू शकतो. एका पानाचा स्पष्ट फोटो वापरा. उपचारापूर्वी स्थानिक कृषी तज्ज्ञांकडून रोगाची खात्री करा.',
  modelTryButton:'पानाचा फोटो तपासा'
});
[
  'supportedTestCount','acceptanceRate','acceptedAccuracy','unsupportedTestCount',
  'rejectionRate','falseAcceptNote','validationAccuracyTitle','validationAccuracyBody',
  'macroF1Title','macroF1Body','classesTitle','classesBody'
].forEach(key => {
  delete I18N.en[key];
  delete I18N.mr[key];
});
const PAGES = [['index.html','navHome'],['detect.html','navDetect'],['dashboard.html','navHistory'],['model.html','navModel'],['about.html','navAbout']];
const here = location.pathname.split('/').pop() || 'index.html';
let currentUser = null;
const authStatus = fetch(`${API}/api/auth/me`, { credentials:'include' })
  .then(response => response.ok ? response.json().then(data => data.user) : null)
  .then(user => { currentUser = user; return user; })
  .catch(error => { console.error('Could not check sign-in status:', error); return null; });
document.body.insertAdjacentHTML('afterbegin',
 `<header><div class="wrap"><a class="brand" href="index.html">Crop<b>Guard</b></a><nav>${PAGES.map(p=>`<a href="${p[0]}" class="${p[0]===here?'on':''}">${t(p[1])}</a>`).join('')}</nav><div class="site-tools"><label class="sr-only" for="site-language">${t('languageLabel')}</label><select id="site-language" aria-label="${t('languageLabel')}"><option value="en">English</option><option value="mr">मराठी</option></select><button id="theme-toggle" type="button"></button></div><div class="auth-actions"><span id="auth-user" hidden></span><a id="auth-sign-in" href="login.html">${t('navSignIn')}</a><a id="auth-register" href="register.html">${t('navRegister')}</a><button id="auth-sign-out" type="button" hidden>${t('navSignOut')}</button></div></div></header>`);
authStatus.then(user => {
  const signIn = document.getElementById('auth-sign-in');
  const register = document.getElementById('auth-register');
  const signOut = document.getElementById('auth-sign-out');
  const name = document.getElementById('auth-user');
  signIn.hidden = !!user;
  register.hidden = !!user;
  signOut.hidden = !user;
  name.hidden = !user;
  if (user) name.textContent = user.name;
});
document.body.insertAdjacentHTML('beforeend',
 `<footer><div class="wrap">${t('footerText')}</div></footer>`);

function applyTranslations() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-aria-label]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAriaLabel)); });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll('title[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('nav a').forEach((el, index) => { el.textContent = t(PAGES[index][1]); });
  document.getElementById('auth-sign-in').textContent = t('navSignIn');
  document.getElementById('auth-register').textContent = t('navRegister');
  document.getElementById('auth-sign-out').textContent = t('navSignOut');
  const footer = document.querySelector('footer .wrap');
  if (footer) footer.textContent = t('footerText');
  const languageLabel = document.querySelector('label[for="site-language"]');
  if (languageLabel) languageLabel.textContent = t('languageLabel');
  const selector = document.getElementById('site-language');
  if (selector) selector.setAttribute('aria-label', t('languageLabel'));
}

function applyTheme() {
  document.body.dataset.theme = theme;
  const button = document.getElementById('theme-toggle');
  if (!button) return;
  button.textContent = t(theme === 'day' ? 'themeNight' : 'themeDay');
  button.setAttribute('aria-label', t(theme === 'day' ? 'themeNightAria' : 'themeDayAria'));
  button.setAttribute('aria-pressed', theme === 'night');
}

function changeLanguage(next) {
  lang = next === 'mr' ? 'mr' : 'en';
  localStorage.setItem('cg-lang', lang);
  applyTranslations();
  const selector = document.getElementById('site-language');
  if (selector) selector.value = lang;
  applyTheme();
  document.dispatchEvent(new Event('cropguard:language'));
}

applyTranslations();
const languageSelector = document.getElementById('site-language');
languageSelector.value = lang;
languageSelector.addEventListener('change', () => changeLanguage(languageSelector.value));
applyTheme();
document.getElementById('theme-toggle').addEventListener('click', () => {
  theme = theme === 'day' ? 'night' : 'day';
  localStorage.setItem('cg-theme', theme);
  applyTheme();
});
document.getElementById('auth-sign-out').addEventListener('click', async () => {
  try {
    const response = await fetch(`${API}/api/auth/logout`, { method:'POST', credentials:'include' });
    if (!response.ok) throw new Error('Sign out failed');
    currentUser = null;
    location.assign('index.html');
  } catch (error) {
    console.error('Could not sign out:', error);
    window.alert(t('signOutFailed'));
  }
});

const historyKey = () => currentUser ? `scans:${currentUser.id}` : null;
const getHistory = () => {
  const key = historyKey();
  if (!key) return [];
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch(e) { return []; }
};
const saveScan = s => {
  const key = historyKey();
  if (!key) return;
  try { localStorage.setItem(key, JSON.stringify([s, ...getHistory()].slice(0, 100))); } catch(e) {}
};

const CROP_KEYS = {
  'Soybean':'cropSoybean','Corn_(maize)':'cropCorn','Grape':'cropGrape','Tomato':'cropTomato',
  'Potato':'cropPotato','Pepper,_bell':'cropPepper','Strawberry':'cropStrawberry'
};
const DISEASE_KEYS = {
  'Healthy':'diseaseHealthy','Common rust':'diseaseCommonRust',
  'Cercospora leaf spot Gray leaf spot':'diseaseCercospora','Northern Leaf Blight':'diseaseNorthernBlight',
  'Black rot':'diseaseBlackRot','Esca (Black Measles)':'diseaseEsca',
  'Leaf blight (Isariopsis Leaf Spot)':'diseaseLeafBlight','Bacterial spot':'diseaseBacterialSpot',
  'Early blight':'diseaseEarlyBlight','Late blight':'diseaseLateBlight',
  'Frog eye leaf spot':'diseaseFrogEye','Mosaic':'diseaseMosaic','Rust':'diseaseRust',
  'Septoria brown spot':'diseaseSeptoriaBrown','Leaf scorch':'diseaseLeafScorch',
  'Leaf Mold':'diseaseLeafMold','Septoria leaf spot':'diseaseSeptoria',
  'Target Spot':'diseaseTargetSpot','Tomato Yellow Leaf Curl Virus':'diseaseYellowCurl',
  'Tomato mosaic virus':'diseaseTomatoMosaic'
};
const CROP_PROFILES = {
  'Soybean': {
    en:'A warm-season legume grown for protein-rich beans and oil. Its leaves grow in groups of three and the plant forms pods.',
    mr:'उष्ण हवामानातील कडधान्य पीक; प्रथिनेयुक्त दाणे आणि तेलासाठी महत्त्वाचे. याची पाने तीनच्या समूहात येतात आणि शेंगा लागतात.'
  },
  'Corn_(maize)': {
    en:'A tall grain crop with broad leaves and ears. Good sunlight and steady moisture support healthy growth.',
    mr:'रुंद पाने आणि कणसे असलेले उंच धान्यपीक. चांगला सूर्यप्रकाश आणि नियमित ओलावा वाढीस मदत करतात.'
  },
  'Grape': {
    en:'A perennial vine grown in clusters. Good airflow, careful pruning and healthy leaves support fruit production.',
    mr:'घोसांनी फळ देणारी बहुवर्षायू वेल. हवा खेळती ठेवणे, योग्य छाटणी आणि निरोगी पाने फळधारणेस मदत करतात.'
  },
  'Tomato': {
    en:'A warm-season fruit vegetable. Consistent watering, sunlight and airflow help the plant grow well.',
    mr:'उष्ण हवामानातील फळभाजी. नियमित पाणी, सूर्यप्रकाश आणि पानांभोवती हवा खेळती राहणे वाढीस उपयुक्त आहे.'
  },
  'Potato': {
    en:'A tuber crop whose leafy canopy feeds the potatoes growing underground. Well-drained soil helps protect the crop.',
    mr:'जमिनीखाली कंद येणारे पीक; वरील हिरवी पाने कंदांच्या वाढीस अन्न तयार करतात. चांगला निचरा पिकासाठी महत्त्वाचा आहे.'
  },
  'Pepper,_bell': {
    en:'A warm-season vegetable with broad leaves and colourful fruit. Even watering and good airflow support healthy plants.',
    mr:'रुंद पाने आणि रंगीबेरंगी फळे असलेली उष्ण हवामानातील भाजी. नियमित पाणी आणि हवा खेळती राहणे निरोगी वाढीस मदत करते.'
  },
  'Strawberry': {
    en:'A low-growing fruit plant that spreads by runners. Mulch and good drainage help keep its leaves and berries healthy.',
    mr:'धावत्या फुटव्यांनी पसरणारे जमिनीजवळ वाढणारे फलपीक. मल्चिंग आणि चांगला निचरा पाने व फळे निरोगी ठेवण्यास मदत करतात.'
  }
};
const DISEASE_GROUPS = {
  'Common rust':'rust','Rust':'rust',
  'Cercospora leaf spot Gray leaf spot':'foliar','Northern Leaf Blight':'foliar',
  'Black rot':'foliar','Leaf blight (Isariopsis Leaf Spot)':'foliar',
  'Early blight':'foliar','Late blight':'foliar','Frog eye leaf spot':'foliar',
  'Septoria brown spot':'foliar','Leaf scorch':'foliar','Leaf Mold':'foliar',
  'Septoria leaf spot':'foliar','Target Spot':'foliar',
  'Bacterial spot':'bacterial','Mosaic':'viral',
  'Tomato Yellow Leaf Curl Virus':'viral','Tomato mosaic virus':'viral',
  'Esca (Black Measles)':'esca'
};
const DISEASE_GUIDANCE = {
  foliar: {
    en:{
      why:'Many leaf spots and blights can persist on infected leaves or crop debris. Humid weather, long periods of wet foliage, rain splash and crowded plants can increase spread; conditions vary by disease.',
      precautions:'Remove badly affected leaves and crop debris. Water near the soil, improve airflow and rotate crops when practical. Confirm the cause with a local agricultural expert before treatment.'
    },
    mr:{
      why:'पानांवरील अनेक डाग व करपा रोगग्रस्त पाने किंवा अवशेषांवर टिकू शकतात. दमट हवा, पाने बराच वेळ ओली राहणे, पावसाचे तुषार आणि दाट लागवड यामुळे प्रसार वाढू शकतो; नेमकी परिस्थिती रोगानुसार बदलते.',
      precautions:'जास्त बाधित पाने आणि पीक-अवशेष काढा. पानांऐवजी मुळांजवळ पाणी द्या, हवा खेळती ठेवा आणि शक्य असल्यास पीक फेरपालट करा. उपचारापूर्वी कृषी तज्ज्ञांकडून कारणाची खात्री करा.'
    }
  },
  rust: {
    en:{
      why:'Rust is caused by wind-borne fungal spores. Humidity and moisture on leaves can help the spores infect plants.',
      precautions:'Check nearby plants and remove infected debris. Use locally recommended resistant varieties when available, and ask an agricultural expert before treatment.'
    },
    mr:{
      why:'रस्ट हा वाऱ्याने पसरणाऱ्या बुरशीच्या बीजाणूंमुळे होतो. दमट हवा आणि पानांवरील ओलावा संसर्गास अनुकूल ठरू शकतो.',
      precautions:'आजूबाजूची झाडे तपासा आणि बाधित अवशेष काढा. उपलब्ध असल्यास स्थानिक शिफारशीनुसार प्रतिकारक्षम वाण निवडा; उपचारापूर्वी कृषी तज्ज्ञांचा सल्ला घ्या.'
    }
  },
  bacterial: {
    en:{
      why:'Bacteria may arrive on infected seed or transplants and spread through splashing water or handling wet foliage. Warm, wet conditions can raise risk.',
      precautions:'Use healthy seed and transplants, avoid handling wet plants, clean tools and water near the soil. Remove badly affected material and confirm the cause before treatment.'
    },
    mr:{
      why:'बॅक्टेरिया रोगग्रस्त बियाणे किंवा रोपांतून येऊ शकतात आणि पाण्याचे तुषार किंवा ओली पाने हाताळल्याने पसरू शकतात. उबदार व ओलसर परिस्थितीत धोका वाढू शकतो.',
      precautions:'निरोगी बियाणे व रोपे वापरा, ओली झाडे हाताळणे टाळा, साधने स्वच्छ ठेवा आणि मुळांजवळ पाणी द्या. जास्त बाधित भाग काढून उपचारापूर्वी कारणाची खात्री करा.'
    }
  },
  viral: {
    en:{
      why:'Viruses may spread through infected planting material or sap-feeding insects such as whiteflies or aphids. The carrier depends on the virus.',
      precautions:'Start with healthy planting material, monitor for insect carriers and control nearby weed hosts. Ask an agricultural expert how to handle severely affected plants; sprays do not cure a virus.'
    },
    mr:{
      why:'विषाणू रोगग्रस्त लागवड साहित्याद्वारे किंवा पांढरी माशी व मावा यांसारख्या रसशोषक किडींमुळे पसरू शकतात. प्रसारक कीड विषाणूनुसार बदलते.',
      precautions:'निरोगी लागवड साहित्य वापरा, प्रसारक किडींचे निरीक्षण करा आणि जवळची तणयुक्त यजमान झाडे काढा. जास्त बाधित झाडांबाबत कृषी तज्ज्ञांचा सल्ला घ्या; फवारणीने विषाणू बरा होत नाही.'
    }
  },
  esca: {
    en:{
      why:'Esca is a grapevine trunk disease linked to fungi entering pruning wounds. Vine age, pruning injury and weather can affect symptoms.',
      precautions:'Prune in dry weather, sanitize tools and seek local guidance on removing affected wood and protecting pruning wounds. Confirm the diagnosis with a grape-growing expert.'
    },
    mr:{
      why:'एस्का हा द्राक्षवेलीच्या खोडाचा रोग असून छाटणीच्या जखमांतून बुरशी प्रवेश करू शकते. वेलीचे वय, छाटणीतील जखमा आणि हवामानामुळे लक्षणे बदलू शकतात.',
      precautions:'कोरड्या हवेत छाटणी करा आणि साधने निर्जंतुक ठेवा. बाधित लाकूड काढणे व छाटणीच्या जखमांचे संरक्षण यासाठी स्थानिक मार्गदर्शन घ्या; द्राक्षतज्ज्ञांकडून निदानाची खात्री करा.'
    }
  },
  healthy: {
    en:{
      why:'No clear disease symptoms were detected in this photo. Early or less-visible problems may not show up in an image.',
      precautions:'Keep checking leaves regularly, water near the soil and maintain clean tools and good airflow. No treatment is indicated by this image alone.'
    },
    mr:{
      why:'या फोटोमध्ये रोगाची स्पष्ट लक्षणे आढळली नाहीत. सुरुवातीची किंवा कमी दिसणारी समस्या फोटोमध्ये दिसेलच असे नाही.',
      precautions:'पानांची नियमित तपासणी करा, मुळांजवळ पाणी द्या, साधने स्वच्छ ठेवा आणि हवा खेळती ठेवा. केवळ या फोटोवरून उपचाराची गरज ठरत नाही.'
    }
  },
  general: {
    en:{
      why:'This image model cannot determine the exact cause of leaf symptoms. Weather, pests, water or nutrient stress can look similar to disease.',
      precautions:'Check several leaves and the whole plant, note recent weather and watering, and ask a local agricultural expert to confirm the cause before treatment.'
    },
    mr:{
      why:'फोटोवरून पानांवरील लक्षणांचे नेमके कारण AI मॉडेल ठरवू शकत नाही. हवामान, कीड, पाण्याचा किंवा अन्नद्रव्यांचा ताण रोगासारखा दिसू शकतो.',
      precautions:'अनेक पाने आणि संपूर्ण झाड तपासा, अलीकडील हवामान व पाण्याची नोंद घ्या आणि उपचारापूर्वी स्थानिक कृषी तज्ज्ञांकडून कारणाची खात्री करा.'
    }
  }
};
const WEATHER_CODES = {
  0:{en:'Clear sky',mr:'स्वच्छ आकाश'},
  1:{en:'Mainly clear',mr:'मुख्यतः निरभ्र'},
  2:{en:'Partly cloudy',mr:'अंशतः ढगाळ'},
  3:{en:'Overcast',mr:'ढगाळ'},
  45:{en:'Fog',mr:'धुके'},
  48:{en:'Depositing rime fog',mr:'दंवयुक्त धुके'},
  51:{en:'Light drizzle',mr:'हलकी रिमझिम'},
  53:{en:'Moderate drizzle',mr:'मध्यम रिमझिम'},
  55:{en:'Dense drizzle',mr:'जोरदार रिमझिम'},
  56:{en:'Freezing drizzle',mr:'गोठणारी रिमझिम'},
  57:{en:'Dense freezing drizzle',mr:'जोरदार गोठणारी रिमझिम'},
  61:{en:'Light rain',mr:'हलका पाऊस'},
  63:{en:'Moderate rain',mr:'मध्यम पाऊस'},
  65:{en:'Heavy rain',mr:'मुसळधार पाऊस'},
  66:{en:'Freezing rain',mr:'गोठणारा पाऊस'},
  67:{en:'Heavy freezing rain',mr:'मुसळधार गोठणारा पाऊस'},
  71:{en:'Light snow',mr:'हलका हिमवर्षाव'},
  73:{en:'Moderate snow',mr:'मध्यम हिमवर्षाव'},
  75:{en:'Heavy snow',mr:'मुसळधार हिमवर्षाव'},
  77:{en:'Snow grains',mr:'बर्फाचे कण'},
  80:{en:'Light rain showers',mr:'हलकी सरी'},
  81:{en:'Moderate rain showers',mr:'मध्यम सरी'},
  82:{en:'Heavy rain showers',mr:'जोरदार सरी'},
  85:{en:'Light snow showers',mr:'हलका हिमवर्षाव'},
  86:{en:'Heavy snow showers',mr:'जोरदार हिमवर्षाव'},
  95:{en:'Thunderstorm',mr:'मेघगर्जनेसह पाऊस'},
  96:{en:'Thunderstorm with hail',mr:'गारांसह मेघगर्जना'},
  99:{en:'Heavy thunderstorm with hail',mr:'मोठ्या गारांसह जोरदार मेघगर्जना'}
};
const localizeCrop = crop => {
  if (!crop) return '';
  if (crop === 'Unknown') return t('cropUnknown');
  if (crop === 'Not checked') return t('cropNotChecked');
  return CROP_KEYS[crop] ? t(CROP_KEYS[crop]) : crop;
};
const localizeDisease = disease => {
  if (disease === 'Not checked') return t('notChecked');
  if (disease === 'Unknown') return t('cropUnknown');
  return DISEASE_KEYS[disease] ? t(DISEASE_KEYS[disease]) : disease;
};
const localizeRejection = message => {
  if (lang !== 'mr') return message;
  if (message && message.includes('low confidence') && message.includes('unusual feature distance')) return t('rejectionBoth');
  if (message && message.includes('unusual feature distance')) return t('rejectionDistance');
  if (message && message.includes('low confidence')) return t('rejectionLowConfidence');
  return message;
};

const fileIn = document.getElementById('file');
let lastPrediction = null;
let weatherSnapshot = null;
let lastClientError = null;
let lastImageUrl = '';
let lastFileName = '';
const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[char]));
const openPrintableReport = () => {
  if (!lastPrediction || !lastImageUrl) return;
  const reportWindow = window.open('', '_blank');
  if (!reportWindow) {
    const notice = document.createElement('p');
    notice.className = 'report-warning';
    notice.textContent = t('reportPopupBlocked');
    document.getElementById('out').appendChild(notice);
    return;
  }
  const crop = localizeCrop(lastPrediction.crop);
  const disease = lastPrediction.healthy ? t('healthyLeaf') : localizeDisease(lastPrediction.disease);
  const alternatives = (lastPrediction.top || []).map(item =>
    `<li>${escapeHtml(localizeDisease(item.disease))} — ${(item.confidence*100).toFixed(1)}%</li>`
  ).join('');
  const timestamp = new Intl.DateTimeFormat(lang === 'mr' ? 'mr-IN' : 'en-IN', {
    dateStyle:'long', timeStyle:'short'
  }).format(new Date());
  const title = `${t('reportTitle')} — ${crop}`;
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)}</title><link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;600;800&family=Noto+Sans+Devanagari:wght@400;600;800&display=swap" rel="stylesheet"><style>
    *{box-sizing:border-box}body{margin:0;padding:32px;background:#f2f6f2;color:#18231c;font:16px/1.55 'Figtree','Noto Sans Devanagari',Arial,sans-serif}.report{max-width:820px;margin:auto;background:#fff;border:1px solid #d5e6da;border-radius:16px;overflow:hidden}.head{background:#0f2a1d;color:#fff;padding:26px 32px}.head h1{margin:0 0 4px;font-size:28px}.head p{margin:0;color:#d2e7d8}.content{padding:28px 32px}.photo{display:block;max-width:100%;max-height:420px;object-fit:contain;margin:0 auto 24px;border-radius:10px}.grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.item{border:1px solid #d5e6da;border-radius:10px;padding:14px}.label{color:#4c6256;font-size:13px}.value{font-size:18px;font-weight:600}.section{margin-top:24px}.section h2{font-size:20px;margin:0 0 10px}.section ul{margin:0;padding-left:22px}.disclaimer{margin-top:24px;padding:14px;background:#f2f6f2;border-left:4px solid #2b7fbf}.print-actions{text-align:center;margin:20px 0}.print-actions button{border:0;border-radius:8px;padding:10px 18px;background:#1f8a4c;color:#fff;font:600 16px 'Figtree','Noto Sans Devanagari',sans-serif;cursor:pointer}.print-note{margin-top:8px;color:#4c6256;font-size:13px}.foot{padding:18px 32px;border-top:1px solid #d5e6da;color:#4c6256;font-size:13px}@media(max-width:600px){body{padding:10px}.content{padding:20px}.head{padding:22px}.grid{grid-template-columns:1fr}}@media print{body{padding:0;background:#fff}.report{max-width:none;border:0;border-radius:0}.print-actions{display:none}.head,.disclaimer{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
    </style></head><body><main class="report"><header class="head"><h1>${escapeHtml(t('reportTitle'))}</h1><p>${escapeHtml(t('reportSubtitle'))}</p></header><div class="content"><h2>${escapeHtml(t('reportImage'))}</h2><img class="photo" src="${escapeHtml(lastImageUrl)}" alt="${escapeHtml(t('reportImage'))}"><section class="section"><h2>${escapeHtml(t('reportSummary'))}</h2><div class="grid"><div class="item"><div class="label">${escapeHtml(t('reportCrop'))}</div><div class="value">${escapeHtml(crop)}</div></div><div class="item"><div class="label">${escapeHtml(t('reportDisease'))}</div><div class="value">${escapeHtml(disease)}</div></div><div class="item"><div class="label">${escapeHtml(t('reportCropConfidence'))}</div><div class="value">${(lastPrediction.crop_confidence*100).toFixed(1)}%</div></div><div class="item"><div class="label">${escapeHtml(t('reportDiseaseConfidence'))}</div><div class="value">${(lastPrediction.confidence*100).toFixed(1)}%</div></div><div class="item"><div class="label">${escapeHtml(t('reportFile'))}</div><div class="value">${escapeHtml(lastFileName)}</div></div><div class="item"><div class="label">${escapeHtml(t('reportTime'))}</div><div class="value">${escapeHtml(timestamp)}</div></div></div></section><section class="section"><h2>${escapeHtml(t('reportAlternatives'))}</h2><ul>${alternatives}</ul></section><p class="disclaimer">${escapeHtml(t('reportDisclaimer'))}</p><div class="print-actions"><button onclick="window.print()">${escapeHtml(t('reportPrint'))}</button><p class="print-note">${escapeHtml(t('savePdfHint'))}</p></div></div><footer class="foot">CropGuard</footer></main><script>window.addEventListener('load',function(){window.print()});</script></body></html>`;
  reportWindow.document.open();
  reportWindow.document.write(html);
  reportWindow.document.close();
};
const createPdfBlob = canvas => {
  const encoded = canvas.toDataURL('image/jpeg', 0.94).split(',')[1];
  const jpeg = Uint8Array.from(atob(encoded), char => char.charCodeAt(0));
  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let length = 0;
  const append = part => {
    const bytes = typeof part === 'string' ? encoder.encode(part) : part;
    chunks.push(bytes);
    length += bytes.length;
  };
  const object = (number, parts) => {
    offsets[number] = length;
    append(`${number} 0 obj\n`);
    parts.forEach(append);
    append('\nendobj\n');
  };

  append('%PDF-1.4\n');
  object(1, ['<< /Type /Catalog /Pages 2 0 R >>']);
  object(2, ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>']);
  object(3, ['<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>']);
  object(4, [
    `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`,
    jpeg,
    '\nendstream'
  ]);
  const content = 'q 595 0 0 842 0 0 cm /Im0 Do Q';
  object(5, [`<< /Length ${content.length} >>\nstream\n${content}\nendstream`]);

  const xrefOffset = length;
  let xref = 'xref\n0 6\n0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  append(`${xref}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);
  const pdf = new Uint8Array(length);
  let position = 0;
  chunks.forEach(chunk => { pdf.set(chunk, position); position += chunk.length; });
  return new Blob([pdf], { type:'application/pdf' });
};
const downloadPdfReport = async () => {
  if (!lastPrediction || !lastImageUrl) return;
  const button = document.getElementById('download-report');
  button.disabled = true;
  try {
    const pageWidth = 794, pageHeight = 1123, scale = 2;
    const canvas = document.createElement('canvas');
    canvas.width = pageWidth * scale;
    canvas.height = pageHeight * scale;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas is unavailable');
    context.scale(scale, scale);
    const font = '"Noto Sans Devanagari", "Nirmala UI", Arial, sans-serif';
    const wrapped = (value, x, y, maxWidth, lineHeight, maxLines) => {
      const words = String(value).split(/\s+/);
      const lines = [];
      let line = '';
      words.forEach(word => {
        const next = line ? `${line} ${word}` : word;
        if (line && context.measureText(next).width > maxWidth) {
          lines.push(line);
          line = word;
        } else line = next;
      });
      if (line) lines.push(line);
      const visible = lines.slice(0, maxLines);
      if (lines.length > maxLines) visible[maxLines - 1] = `${visible[maxLines - 1]}...`;
      visible.forEach((text, index) => context.fillText(text, x, y + index * lineHeight));
    };
    const card = (label, value, x, y) => {
      context.fillStyle = '#ffffff';
      context.strokeStyle = '#d5e6da';
      context.lineWidth = 1;
      context.fillRect(x, y, 330, 76);
      context.strokeRect(x, y, 330, 76);
      context.fillStyle = '#4c6256';
      context.font = `13px ${font}`;
      context.fillText(label, x + 14, y + 10);
      context.fillStyle = '#18231c';
      context.font = `600 16px ${font}`;
      wrapped(value, x + 14, y + 33, 302, 20, 2);
    };

    context.fillStyle = '#f2f6f2';
    context.fillRect(0, 0, pageWidth, pageHeight);
    context.fillStyle = '#0f2a1d';
    context.fillRect(0, 0, pageWidth, 126);
    context.fillStyle = '#ffffff';
    context.font = `700 27px ${font}`;
    wrapped(t('reportTitle'), 54, 26, 686, 34, 2);
    context.font = `16px ${font}`;
    context.fillText(t('reportSubtitle'), 54, 83);

    context.fillStyle = '#ffffff';
    context.strokeStyle = '#d5e6da';
    context.fillRect(54, 148, 686, 322);
    context.strokeRect(54, 148, 686, 322);
    context.fillStyle = '#18231c';
    context.font = `600 19px ${font}`;
    context.fillText(t('reportImage'), 70, 162);
    const image = document.querySelector('#drop img');
    if (!image) throw new Error('Uploaded image is unavailable');
    await image.decode();
    const maxImageWidth = 654, maxImageHeight = 268;
    const imageScale = Math.min(maxImageWidth / image.naturalWidth, maxImageHeight / image.naturalHeight);
    const imageWidth = image.naturalWidth * imageScale, imageHeight = image.naturalHeight * imageScale;
    context.drawImage(image, 70 + (maxImageWidth - imageWidth) / 2, 194 + (maxImageHeight - imageHeight) / 2, imageWidth, imageHeight);

    const crop = localizeCrop(lastPrediction.crop);
    const disease = lastPrediction.healthy ? t('healthyLeaf') : localizeDisease(lastPrediction.disease);
    const timestamp = new Intl.DateTimeFormat(lang === 'mr' ? 'mr-IN' : 'en-IN', {
      dateStyle:'long', timeStyle:'short'
    }).format(new Date());
    context.fillStyle = '#18231c';
    context.font = `700 21px ${font}`;
    context.fillText(t('reportSummary'), 54, 492);
    card(t('reportCrop'), crop, 54, 526);
    card(t('reportDisease'), disease, 410, 526);
    card(t('reportCropConfidence'), `${(lastPrediction.crop_confidence * 100).toFixed(1)}%`, 54, 612);
    card(t('reportDiseaseConfidence'), `${(lastPrediction.confidence * 100).toFixed(1)}%`, 410, 612);
    card(t('reportFile'), lastFileName, 54, 698);
    card(t('reportTime'), timestamp, 410, 698);

    context.fillStyle = '#18231c';
    context.font = `700 20px ${font}`;
    context.fillText(t('reportAlternatives'), 54, 802);
    context.font = `16px ${font}`;
    (lastPrediction.top || []).slice(0, 3).forEach((item, index) => {
      const label = `${localizeDisease(item.disease)} — ${(item.confidence * 100).toFixed(1)}%`;
      wrapped(label, 70, 834 + index * 26, 650, 22, 1);
    });

    context.fillStyle = '#eaf2ee';
    context.fillRect(54, 928, 686, 118);
    context.fillStyle = '#18231c';
    context.font = `15px ${font}`;
    wrapped(t('reportDisclaimer'), 70, 947, 650, 22, 4);
    context.fillStyle = '#4c6256';
    context.font = `13px ${font}`;
    context.fillText('CropGuard', 54, 1072);

    const url = URL.createObjectURL(createPdfBlob(canvas));
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CropGuard-diagnosis-report.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  } catch (error) {
    console.error('PDF report generation failed:', error);
    const notice = document.createElement('p');
    notice.className = 'report-warning';
    notice.textContent = t('reportDownloadFailed');
    document.getElementById('out').appendChild(notice);
  } finally {
    button.disabled = false;
  }
};
const appendWeatherAdvisory = () => {
  const out = document.getElementById('out');
  if (!out) return;
  const existing = out.querySelector('.weather-advisory');
  if (existing) existing.remove();
  if (!weatherSnapshot || !lastPrediction) return;

  const formatValue = (value, decimals, unit) => Number.isFinite(value)
    ? `${value.toFixed(decimals)} ${unit}`
    : t('weatherNoValue');
  const weatherCode = WEATHER_CODES[weatherSnapshot.weatherCode];
  const conditions = weatherCode ? weatherCode[lang] : t('weatherUnknown');
  const wetSignal = weatherSnapshot.humidity >= 80
    || weatherSnapshot.precipitation > 0
    || weatherSnapshot.rainToday > 0
    || weatherSnapshot.rainChance >= 60;
  const advisory = wetSignal ? t('weatherContextWet') : t('weatherContextDry');
  const card = document.createElement('div');
  card.className = 'weather-advisory';
  card.setAttribute('aria-label', t('weatherCardTitle'));
  card.innerHTML = `
    <div class="weather-advisory-heading">
      <div><p class="weather-eyebrow">${t('weatherCardTitle')}</p><h4>${t('weatherLocationLabel')}</h4></div>
      <span class="weather-provider">${t('weatherProvider')}</span>
    </div>
    <div class="weather-facts">
      <div><span>${t('weatherCondition')}</span><strong>${escapeHtml(conditions)}</strong></div>
      <div><span>${t('weatherTemperature')}</span><strong>${formatValue(weatherSnapshot.temperature, 1, '°C')}</strong></div>
      <div><span>${t('weatherHumidity')}</span><strong>${formatValue(weatherSnapshot.humidity, 0, '%')}</strong></div>
      <div><span>${t('weatherRainNow')}</span><strong>${formatValue(weatherSnapshot.precipitation, 1, 'mm')}</strong></div>
      <div><span>${t('weatherRainToday')}</span><strong>${formatValue(weatherSnapshot.rainToday, 1, 'mm')}</strong></div>
      <div><span>${t('weatherRainChance')}</span><strong>${formatValue(weatherSnapshot.rainChance, 0, '%')}</strong></div>
    </div>
    <p class="weather-context-message">${advisory}</p>
    <p class="weather-disclaimer">${t('weatherDisclaimer')}</p>`;
  out.appendChild(card);
};
const renderPrediction = d => {
  const out = document.getElementById('out');
  if (!out || !d) return;
  if (d.status === 'rejected') {
    const likely = d.predicted_crop
      ? `<p>${t('closestCrop')}: <b>${localizeCrop(d.predicted_crop)}</b>${d.crop_confidence!=null?` (${(d.crop_confidence*100).toFixed(1)}% ${t('confidence')})`:''}</p>`
      : '';
    const title = d.predicted_crop ? t('couldNotVerifyCrop') : t('cropNotSupported');
    out.innerHTML = `<div class="res no"><h3>${title}</h3><p>${localizeRejection(d.message)}</p>${likely}<p>${t('cropCheckSkipped')}</p><p>${t('supportedLabel')}: ${d.supported.map(c=>`<span class="tag">${localizeCrop(c)}</span>`).join(', ')}</p></div>`;
    appendWeatherAdvisory();
    return;
  }
  const low = d.confidence != null && d.confidence < 0.6;
  const disease = localizeDisease(d.disease);
  const cropName = localizeCrop(d.crop);
  const cropProfile = CROP_PROFILES[d.crop] || {
    en:'This is one of the crops supported by CropGuard.',
    mr:'हे क्रॉपगार्डने समर्थित असलेले पीक आहे.'
  };
  const adviceGroup = d.healthy ? 'healthy' : (DISEASE_GROUPS[d.disease] || 'general');
  const advice = DISEASE_GUIDANCE[adviceGroup][lang] || DISEASE_GUIDANCE[adviceGroup].en;
  const cropConfidence = d.crop_confidence != null ? ` &middot; ${t('cropConfidence')}: <b>${(d.crop_confidence*100).toFixed(1)}%</b>` : '';
  const other = d.top && d.top.length > 1
    ? `<p>${t('otherPossibilities')}: ${d.top.slice(1).map(item=>`${escapeHtml(localizeDisease(item.disease))} (${(item.confidence*100).toFixed(0)}%)`).join(', ')}</p>`
    : '';
  out.innerHTML = `<div class="res ok diagnosis-card">
    <h3>${escapeHtml(d.healthy ? t('healthyLeaf') : disease)}</h3>
    <p class="diagnosis-meta">${t('crop')}: <b>${escapeHtml(cropName)}</b>${cropConfidence}${d.confidence!=null?` &middot; ${t('diseaseConfidence')}: <b>${(d.confidence*100).toFixed(1)}%</b>`:''}</p>
    ${low?`<p>${t('lowDiseaseConfidence')}</p>`:''}${other}
    <div class="diagnosis-details">
      <details class="diagnosis-detail">
        <summary>${t('cropOverview')}</summary>
        <div class="diagnosis-copy"><strong>${escapeHtml(cropName)}</strong><p>${escapeHtml(cropProfile[lang] || cropProfile.en)}</p></div>
      </details>
      <details class="diagnosis-detail">
        <summary>${t('whyItHappens')}</summary>
        <div class="diagnosis-copy"><p>${escapeHtml(advice.why)}</p></div>
      </details>
      <details class="diagnosis-detail">
        <summary>${t('precautions')}</summary>
        <div class="diagnosis-copy"><p>${escapeHtml(advice.precautions)}</p></div>
      </details>
    </div>
    <p class="diagnosis-caution">${t('diagnosisCaution')}</p>
    <div class="report-actions"><button class="btn" type="button" id="download-report">${t('downloadPdf')}</button><button class="btn blue" type="button" id="print-report">${t('reportPrint')}</button></div>
  </div>`;
  document.getElementById('download-report').addEventListener('click', downloadPdfReport);
  document.getElementById('print-report').addEventListener('click', openPrintableReport);
  appendWeatherAdvisory();
};
const renderClientError = message => {
  const out = document.getElementById('out');
  if (out) out.innerHTML = `<div class="res no"><h3>${t('couldNotAnalyse')}</h3><p>${message}</p></div>`;
};
if (fileIn) {
  const drop = document.getElementById('drop'), out = document.getElementById('out'), go = document.getElementById('go');
  const cameraStart = document.getElementById('camera-start');
  const cameraCapture = document.getElementById('camera-capture');
  const cameraStopButton = document.getElementById('camera-stop');
  const cameraView = document.getElementById('camera-view');
  const cameraPreview = document.getElementById('camera-preview');
  const cameraStatus = document.getElementById('camera-status');
  const weatherStatus = document.getElementById('weather-status');
  let file = null;
  let cameraStream = null;
  let cameraStatusKey = '';
  let weatherStatusKey = '';
  const setCameraStatus = key => {
    cameraStatusKey = key;
    cameraStatus.textContent = key ? t(key) : '';
  };
  const setWeatherStatus = key => {
    weatherStatusKey = key;
    weatherStatus.textContent = key ? t(key) : '';
  };
  const loadLocalWeather = () => {
    if (!navigator.geolocation) {
      setWeatherStatus('weatherLocationUnsupported');
      return;
    }
    setWeatherStatus('weatherLoading');
    try {
      navigator.geolocation.getCurrentPosition(async position => {
        try {
          const query = new URLSearchParams({
            latitude:String(position.coords.latitude),
            longitude:String(position.coords.longitude),
            current:'temperature_2m,relative_humidity_2m,precipitation,weather_code',
            daily:'precipitation_sum,precipitation_probability_max',
            forecast_days:'1',
            timezone:'auto'
          });
          const response = await fetch(`https://api.open-meteo.com/v1/forecast?${query}`);
          if (!response.ok) throw new Error(`Weather service returned HTTP ${response.status}`);
          const data = await response.json();
          const current = data.current;
          if (!current || !Number.isFinite(current.temperature_2m) || !Number.isFinite(current.relative_humidity_2m)) {
            throw new Error('Weather service returned incomplete current conditions');
          }
          const dailyValue = key => {
            const values = data.daily && data.daily[key];
            return Array.isArray(values) && Number.isFinite(values[0]) ? values[0] : null;
          };
          weatherSnapshot = {
            weatherCode:Number.isInteger(current.weather_code) ? current.weather_code : null,
            temperature:current.temperature_2m,
            humidity:current.relative_humidity_2m,
            precipitation:Number.isFinite(current.precipitation) ? current.precipitation : null,
            rainToday:dailyValue('precipitation_sum'),
            rainChance:dailyValue('precipitation_probability_max')
          };
          setWeatherStatus('weatherReady');
          appendWeatherAdvisory();
        } catch (error) {
          console.error('Could not load local weather:', error);
          setWeatherStatus('weatherUnavailable');
        }
      }, error => {
        setWeatherStatus(error.code === 1 ? 'weatherLocationDenied' : 'weatherLocationUnavailable');
      }, {
        enableHighAccuracy:false,
        maximumAge:300000,
        timeout:15000
      });
    } catch (error) {
      console.error('Could not request the device location:', error);
      setWeatherStatus('weatherLocationUnavailable');
    }
  };
  const stopCamera = () => {
    if (cameraStream) cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
    cameraPreview.srcObject = null;
    cameraView.hidden = true;
    cameraStart.hidden = false;
    cameraCapture.hidden = true;
    cameraStopButton.hidden = true;
  };
  const pick = f => {
    if (!f) return;
    lastPrediction = null;
    lastClientError = null;
    if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { out.innerHTML = `<div class="res no">${t('invalidPhoto')}</div>`; return; }
    if (f.size > 10*1024*1024) { out.innerHTML = `<div class="res no">${t('photoTooLarge')}</div>`; return; }
    stopCamera();
    setCameraStatus('');
    file = f;
    if (lastImageUrl) URL.revokeObjectURL(lastImageUrl);
    lastFileName = file.name;
    lastImageUrl = URL.createObjectURL(file);
    drop.innerHTML = ''; const im = new Image(); im.src = lastImageUrl; im.alt = lang === 'mr' ? 'निवडलेला पानाचा फोटो' : 'Selected leaf photo'; drop.appendChild(im); go.disabled = false; out.innerHTML = '';
  };
  cameraStart.addEventListener('click', async () => {
    if (!navigator.mediaDevices || typeof navigator.mediaDevices.getUserMedia !== 'function') {
      setCameraStatus('cameraUnsupported');
      return;
    }
    setCameraStatus('cameraStarting');
    try {
      cameraStream = await navigator.mediaDevices.getUserMedia({
        video:{facingMode:{ideal:'environment'}},
        audio:false
      });
      cameraPreview.srcObject = cameraStream;
      await cameraPreview.play();
      cameraView.hidden = false;
      cameraStart.hidden = true;
      cameraCapture.hidden = false;
      cameraStopButton.hidden = false;
      setCameraStatus('cameraReady');
      loadLocalWeather();
    } catch (error) {
      console.error('Camera could not be started:', error);
      stopCamera();
      const key = error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError'
        ? 'cameraPermissionDenied'
        : error.name === 'NotFoundError'
          ? 'cameraUnavailable'
          : 'cameraStartFailed';
      setCameraStatus(key);
    }
  });
  cameraStopButton.addEventListener('click', () => {
    stopCamera();
    setCameraStatus('cameraStopped');
  });
  cameraCapture.addEventListener('click', () => {
    if (!cameraStream || cameraPreview.readyState < 2 || !cameraPreview.videoWidth) {
      setCameraStatus('cameraNotReady');
      return;
    }
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 2000 / Math.max(cameraPreview.videoWidth, cameraPreview.videoHeight));
    canvas.width = Math.round(cameraPreview.videoWidth * scale);
    canvas.height = Math.round(cameraPreview.videoHeight * scale);
    const context = canvas.getContext('2d');
    if (!context) {
      setCameraStatus('cameraCaptureFailed');
      return;
    }
    try {
      context.drawImage(cameraPreview, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(blob => {
        if (!blob) {
          setCameraStatus('cameraCaptureFailed');
          return;
        }
        pick(new File([blob], `cropguard-camera-${Date.now()}.jpg`, {type:'image/jpeg'}));
        setCameraStatus('cameraCaptured');
      }, 'image/jpeg', 0.92);
    } catch (error) {
      console.error('Camera photo capture failed:', error);
      setCameraStatus('cameraCaptureFailed');
    }
  });
  document.addEventListener('cropguard:language', () => {
    if (cameraStatusKey) cameraStatus.textContent = t(cameraStatusKey);
    if (weatherStatusKey) weatherStatus.textContent = t(weatherStatusKey);
  });
  window.addEventListener('pagehide', stopCamera);
  drop.onclick = () => fileIn.click();
  drop.ondragover = e => e.preventDefault();
  drop.ondrop = e => { e.preventDefault(); pick(e.dataTransfer.files[0]); };
  fileIn.onchange = () => pick(fileIn.files[0]);
  go.onclick = async () => {
    go.disabled = true; out.innerHTML = `<div class="res">${t('checkingProgress')}</div>`;
    const fd = new FormData(); fd.append('image', file);
    try {
      await authStatus;
      if (!currentUser) {
        location.assign('login.html?next=%2Fdetect.html');
        return;
      }
      const r = await fetch(API + '/api/predict', { method:'POST', body: fd, credentials:'include' });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Server error');
      lastPrediction = d;
      lastClientError = null;
      renderPrediction(d);
      saveScan({ time: new Date().toLocaleString(lang === 'mr' ? 'mr-IN' : 'en-IN'), file: file.name, crop: d.crop, disease: d.disease || 'Not checked', status: d.status });
    } catch (e) {
      lastClientError = e.message;
      renderClientError(lastClientError);
    }
    go.disabled = false;
  };
}
const hb = document.getElementById('hist');
let renderHistory = () => {};
if (hb) {
  renderHistory = () => {
    const h = getHistory();
    hb.replaceChildren();
    if (!h.length) {
      const row = hb.insertRow();
      const cell = row.insertCell();
      cell.colSpan = 5;
      cell.textContent = t('emptyHistory');
    } else {
      h.forEach(scan => {
        const row = hb.insertRow();
        [scan.time,scan.file,localizeCrop(scan.crop),localizeDisease(scan.disease),t(scan.status === 'ok' ? 'outcomeAnalysed' : 'outcomeRejected')]
          .forEach(value => { row.insertCell().textContent = value || ''; });
      });
    }
    document.getElementById('n-total').textContent = h.length;
    document.getElementById('n-ok').textContent = h.filter(scan=>scan.status==='ok').length;
    document.getElementById('n-rej').textContent = h.filter(scan=>scan.status!=='ok').length;
  };
  authStatus.then(renderHistory);
  const c = document.getElementById('clear');
  if (c) c.onclick = () => {
    const key = historyKey();
    if (key) localStorage.removeItem(key);
    renderHistory();
  };
}
document.addEventListener('cropguard:language', () => {
  if (lastPrediction) renderPrediction(lastPrediction);
  if (lastClientError) renderClientError(lastClientError);
  renderHistory();
  if (typeof paint === 'function') paint();
});

/* ---------- Farmer chatbot (English + Marathi) ---------- */
const KB = [
 {k:[/^(hi|hey|hello)\b/,'namaste','नमस्कार','नमस्ते'],
  en:"Hello! I am the CropGuard assistant. Ask me about crop diseases, taking a good photo, or using this app.",
  mr:"नमस्कार! मी क्रॉपगार्ड सहाय्यक आहे. पिकांचे रोग, चांगला फोटो कसा काढायचा किंवा अॅप कसे वापरायचे याबद्दल विचारा."},
 {k:['how to use','how do i use','upload','कसे वापर','अपलोड'],
  en:"1. Open the Detect page.\n2. Choose a close, clear photo of one leaf.\n3. Press Analyse photo.\nThe crop is identified first, then the disease is checked.",
  mr:"१) 'रोग ओळखा' पानावर जा.\n२) एका पानाचा स्पष्ट, जवळून फोटो निवडा.\n३) 'फोटो तपासा' दाबा.\nआधी पीक ओळखले जाते, मग रोग तपासला जातो."},
 {k:['photo','picture','blur','फोटो','छायाचित्र'],
  en:"Take the photo in daylight, close to one leaf. Keep it sharp and centred, and keep your hand and shadows off the leaf.",
  mr:"दिवसाच्या उजेडात एकाच पानाचा जवळून फोटो घ्या. फोटो धूसर नसावा आणि पान मधोमध असावे. हात किंवा सावली पानावर येऊ देऊ नका."},
 {k:['unknown','not supported','अज्ञात','समर्थित नाही'],
  en:"Unknown means the crop in the photo is not one of the 7 supported crops, or the photo is unclear. No disease check is run. Try a clearer photo of a single leaf.",
  mr:"'Unknown' म्हणजे फोटोमधील पीक ७ समर्थित पिकांपैकी नाही किंवा फोटो स्पष्ट नाही. त्यामुळे रोग तपासणी केली जात नाही. एका पानाचा स्पष्ट फोटो पुन्हा काढून पहा."},
 {k:['crop','supported','पिके','पीक','समर्थित'],
  en:"Supported crops: Soybean, Corn (maize), Grape, Tomato, Potato, Bell pepper and Strawberry.",
  mr:"समर्थित पिके: सोयाबीन, मका, द्राक्ष, टोमॅटो, बटाटा, ढोबळी मिरची आणि स्ट्रॉबेरी."},
 {k:['late blight','लेट ब्लाइट','उशिरा'],
  en:"Late blight spreads fast in cool, damp weather. Look for water-soaked patches and white mould under the leaf. Separate affected plants at once and ask a local agriculture expert quickly.",
  mr:"उशिरा येणारा करपा (लेट ब्लाइट) थंड आणि दमट हवामानात वेगाने पसरतो. पानांवर पाणथळ डाग आणि खाली पांढरी बुरशी दिसते. बाधित झाडे लगेच वेगळी करा आणि कृषी तज्ज्ञांचा सल्ला घ्या."},
 {k:['early blight','blight','अर्ली','करपा'],
  en:"Early blight affects tomato and potato. Older leaves get brown spots with ring patterns. Remove affected leaves, avoid watering over the leaves and rotate crops. Ask your local agriculture centre which fungicide and amount to use.",
  mr:"अर्ली ब्लाइट (करपा) टोमॅटो आणि बटाट्यावर येतो. जुन्या पानांवर रिंगांसारखे तपकिरी ठिपके दिसतात. बाधित पाने काढा, पानांवर वरून पाणी देणे टाळा आणि पीक फेरपालट करा. योग्य बुरशीनाशक आणि प्रमाणासाठी स्थानिक कृषी केंद्राचा सल्ला घ्या."},
 {k:['mildew','powder','भुरी','पावडर'],
  en:"Powdery mildew shows as white powder on leaves. Keep air moving between plants and avoid leaves staying wet at night. Ask an expert for the right product and amount.",
  mr:"भुरी रोगात पानांवर पांढरी पावडर दिसते. झाडांमध्ये हवा खेळती ठेवा आणि रात्री पाने ओली राहू देऊ नका. औषध आणि प्रमाणासाठी कृषी तज्ज्ञांना विचारा."},
 {k:['yellow','nutrient','deficien','पिवळ','अन्नद्रव्य'],
  en:"Yellow leaves can come from missing nutrients (such as nitrogen or iron), too much or too little water, or disease. Get the soil tested and check a leaf photo on the Detect page.",
  mr:"पाने पिवळी पडणे हे अन्नद्रव्यांची कमतरता (नत्र, लोह), जास्त किंवा कमी पाणी किंवा रोगामुळे असू शकते. माती परीक्षण करा आणि 'रोग ओळखा' पानावर पानाचा फोटो तपासा."},
 {k:['water','irrigat','पाणी','सिंचन'],
  en:"Water near the roots and avoid wetting the leaves, because wet leaves help fungal disease. Morning is the best time.",
  mr:"मुळांजवळ पाणी द्या आणि पाने ओली करणे टाळा, कारण ओल्या पानांमुळे बुरशीजन्य रोग वाढतात. सकाळची वेळ चांगली."},
 {k:['prevent','प्रतिबंध','टाळ'],
  en:"Use healthy seed, rotate crops, remove affected leaves early, give plants space and check leaves once a week.",
  mr:"निरोगी बियाणे वापरा, पीक फेरपालट करा, बाधित पाने लवकर काढा, झाडांमध्ये अंतर ठेवा आणि आठवड्यातून एकदा पाने तपासा."},
 {k:['spray','pesticide','fungicide','dose','फवारणी','औषध','प्रमाण'],
  en:"I cannot give spray amounts. Read the product label, wear gloves and a mask, and ask your nearest Krishi Vigyan Kendra or agriculture officer.",
  mr:"मी फवारणीचे प्रमाण सांगू शकत नाही. लेबल काळजीपूर्वक वाचा, हातमोजे आणि मास्क वापरा आणि जवळच्या कृषी विज्ञान केंद्र किंवा कृषी अधिकाऱ्यांचा सल्ला घ्या."},
 {k:['helpline','call','expert','contact','हेल्पलाइन','संपर्क','तज्ज्ञ'],
  en:"Kisan Call Centre: 1800-180-1551 (toll-free). Please confirm the number before relying on it.",
  mr:"किसान कॉल सेंटर: 1800-180-1551 (टोल-फ्री). वापरण्यापूर्वी क्रमांक एकदा तपासून घ्या."},
 {k:['thank','धन्यवाद','आभार'],
  en:"You are welcome. Ask again any time.", mr:"आभार! आणखी काही विचारायचे असल्यास सांगा."}
];
const FALL = {en:"Sorry, I did not understand. Pick a question below, or ask about a crop disease, photos or spraying.",
              mr:"माफ करा, मला हे समजले नाही. खालील पर्याय निवडा किंवा पिकाचा रोग, फोटो काढणे किंवा फवारणी याबद्दल विचारा."};
const CHIPS = {en:['How to use','Photo tips','Supported crops','Early blight','Yellow leaves','Spray advice'],
               mr:['कसे वापरावे','फोटो टिप्स','समर्थित पिके','अर्ली ब्लाइट','पाने पिवळी','फवारणी सल्ला']};
const UI = {en:{title:'CropGuard assistant',ph:'Type your question',send:'Send',open:'Ask for help',close:'Close'},
            mr:{title:'क्रॉपगार्ड सहाय्यक',ph:'तुमचा प्रश्न लिहा',send:'पाठवा',open:'मदत विचारा',close:'बंद करा'}};
document.body.insertAdjacentHTML('beforeend',
 `<button id="cg-btn" aria-expanded="false" aria-controls="cg"></button>
  <div id="cg" role="dialog"><div class="cg-h"><b id="cg-t"></b></div>
  <div id="cg-m" aria-live="polite"></div><div id="cg-q"></div>
  <form id="cg-f"><input id="cg-i" autocomplete="off"><button class="btn" id="cg-s"></button></form></div>`);
const $ = id => document.getElementById(id);
const say = (txt, who, l) => { const d = document.createElement('div'); d.className = 'm ' + who; d.lang = l || lang; d.textContent = txt; $('cg-m').appendChild(d); $('cg-m').scrollTop = 1e6; };
const localReply = text => {
  const t = text.toLowerCase(), l = /[\u0900-\u097F]/.test(text) ? 'mr' : lang;
  const hit = KB.find(e => e.k.some(k => typeof k === 'string' ? t.includes(k) : k.test(t)));
  say(hit ? hit[l] : FALL[l], 'bot', l);
};
let chatHist = [];
const reply = async text => {
  const l = /[\u0900-\u097F]/.test(text) ? 'mr' : lang;
  const wait = document.createElement('div'); wait.className = 'm bot'; wait.textContent = l === 'mr' ? 'विचार करत आहे…' : 'Thinking…';
  $('cg-m').appendChild(wait); $('cg-m').scrollTop = 1e6;
  try {
    const r = await fetch(API + '/api/chat', { method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body: JSON.stringify({ message: text, history: chatHist, lang: l }) });
    const d = await r.json(); if (!r.ok) throw new Error(d.error || 'AI error');
    wait.remove(); say(d.reply, 'bot', l);
    chatHist = [...chatHist, {role:'user', text}, {role:'assistant', text:d.reply}].slice(-6);
  } catch (e) { wait.remove(); localReply(text); }
};
const paint = () => {
  $('cg-t').textContent = UI[lang].title; $('cg-i').placeholder = UI[lang].ph; $('cg-s').textContent = UI[lang].send;
  $('cg').setAttribute('aria-label', UI[lang].title);
  $('cg-btn').textContent = $('cg').classList.contains('open') ? UI[lang].close : UI[lang].open;
  $('cg-q').innerHTML = ''; CHIPS[lang].forEach(c => { const b = document.createElement('button'); b.type = 'button'; b.textContent = c; b.onclick = () => { say(c, 'me'); reply(c); }; $('cg-q').appendChild(b); });
};
$('cg-btn').onclick = () => {
  const o = $('cg').classList.toggle('open'); $('cg-btn').setAttribute('aria-expanded', o);
  if (o && !$('cg-m').children.length) localReply('hello'); paint(); if (o) $('cg-i').focus();
};
$('cg-f').onsubmit = e => { e.preventDefault(); const v = $('cg-i').value.trim(); if (!v) return; say(v, 'me', /[\u0900-\u097F]/.test(v) ? 'mr' : lang); $('cg-i').value = ''; reply(v); };
paint();

const mf=document.getElementById('mapf');
if(mf){const mq=document.getElementById('mq'),mp=document.getElementById('mp'),st=document.getElementById('mst'),ml=document.getElementById('mlink');
 const upd=q=>{const u='https://www.google.com/maps?q='+encodeURIComponent(q);mf.src=u+'&output=embed';ml.href=u;};
 const find=()=>{const p=mp.value.trim();st.textContent='';upd(mq.value+(p?' near '+p:''));};
 document.getElementById('msearch').onclick=find;mp.onkeydown=e=>{if(e.key==='Enter')find();};mq.onchange=find;
 document.getElementById('mloc').onclick=()=>{if(!navigator.geolocation){st.textContent=t('noGeolocation');return;}
  st.textContent=t('findingLocation');
  navigator.geolocation.getCurrentPosition(g=>{st.textContent='';upd(mq.value+' near '+g.coords.latitude.toFixed(5)+','+g.coords.longitude.toFixed(5));},()=>{st.textContent=t('locationFailed');});};
 document.addEventListener('cropguard:language',()=>{st.textContent='';});}

const contactForm = document.getElementById('contact-form');
if (contactForm) contactForm.addEventListener('submit', event => {
  event.preventDefault();
  contactForm.innerHTML = '<p><b data-i18n="messageNotSent"></b></p>';
  applyTranslations();
});

const cropDetails = {
  soybean: {
    en:{title:'Soybean',description:'Soybean is a protein-rich legume valued for edible beans, oil and livestock feed. Its paired leaves and compact pods develop across warm, well-drained growing conditions.',season:'June to October',risks:'Rust, bacterial blight and cercospora leaf spot'},
    mr:{title:'सोयाबीन',description:'सोयाबीन हे प्रोटीनयुक्त कडधान्य आहे. याची तेलासाठी लागवड आणि जनावरांच्या खाद्यासाठीही मोठ्या प्रमाणावर वापर होतो. तापमान अनुकूल आणि निचरा चांगला असलेल्या जमिनीवर उत्तम वाढते.',season:'जून ते ऑक्टोबर',risks:'रस्ट, बॅक्टेरियल ब्लाइट आणि सेरकोस्पोरा पानांचे ठिपके'}
  },
  corn: {
    en:{title:'Corn (maize)',description:'Corn produces tall plants with broad leaves and grain-filled ears. It needs fertile soil, steady moisture and enough sunlight from sowing until harvest.',season:'June to September',risks:'Northern leaf blight, common rust and grey leaf spot'},
    mr:{title:'मका',description:'मका हा उंच वाढणारा धान्यपीक आहे. रुंद पाने आणि दाण्यांनी भरलेले कणीस हे त्याचे मुख्य वैशिष्ट्य आहे. पेरणीपासून काढणीपर्यंत भरपूर सूर्यप्रकाश आणि नियतकालिक पाणी आवश्यक आहे.',season:'जून ते सप्टेंबर',risks:'नॉर्दर्न लीफ ब्लाइट, कॉमन रस्ट आणि ग्रे लीफ स्पॉट'}
  },
  grape: {
    en:{title:'Grape',description:'Grapes grow on trained vines and produce clusters of fruit used for fresh eating, juice and wine. Pruning, airflow and careful canopy management are especially important.',season:'October to April',risks:'Black rot, powdery mildew and downy mildew'},
    mr:{title:'द्राक्ष',description:'द्राक्षाची वेल कुंडीत किंवा आडांवर वाढवली जाते आणि त्यातून खाण्यासाठी, रसासाठी किंवा मद्यासाठी वापरले जाणारे फलद्राक्ष तयार होतात. छाटणी आणि वेलीभोवती हवा येणे महत्त्वाचे आहे.',season:'ऑक्टोबर ते एप्रिल',risks:'ब्लॅक रोट, पावडरी मिल्ड्यू आणि डाउनी मिल्ड्यू'}
  },
  tomato: {
    en:{title:'Tomato',description:'Tomato is a warm-season fruiting crop grown for fresh and processed use. Healthy plants have firm stems and green leaves; staking and pruning help protect fruit and improve airflow.',season:'September to February',risks:'Early blight, late blight and bacterial spot'},
    mr:{title:'टोमॅटो',description:'टोमॅटो हे उष्ण हवामानात येणारे फलपीक आहे. मजबूत देठ आणि हिरवी पाने निरोगी वनस्पतीचे लक्षण आहेत. रोपे आधार देऊन लावणे आणि छाटणीमुळे पाने व फळे अधिक निरोगी राहतात.',season:'सप्टेंबर ते फेब्रुवारी',risks:'अर्ली ब्लाइट, लेट ब्लाइट आणि बॅक्टेरियल स्पॉट'}
  },
  potato: {
    en:{title:'Potato',description:'Potato is a tuber crop cultivated for nutritious underground storage organs. Loose, well-drained soil and disease-free seed tubers support strong, even growth.',season:'October to February',risks:'Late blight, early blight and common scab'},
    mr:{title:'बटाटा',description:'बटाटा हा जमिनीखाली पोषक कंद निर्माण करणारा पीक आहे. हलकी, निचरा योग्य असलेली माती आणि रोगमुक्त बी-बटाटे मजबूत व समान वाढीस मदत करतात.',season:'ऑक्टोबर ते फेब्रुवारी',risks:'लेट ब्लाइट, अर्ली ब्लाइट आणि कॉमन स्कॅब'}
  },
  pepper: {
    en:{title:'Bell pepper',description:'Bell pepper is a warm-season vegetable that produces colourful, thick-walled fruit. It thrives in rich soil with consistent moisture and protection from extreme heat.',season:'June to November',risks:'Bacterial spot, powdery mildew and sunscald'},
    mr:{title:'ढोबळी मिरची',description:'ढोबळी मिरची हे उष्णमंडलीय भाज्यापीक आहे. त्यातून जाड भिंतींची अनेक रंगांची फळे मिळतात. सेंद्रिय आणि सुपीक माती, नियमित पाणी आणि अतिउष्णतेपासून संरक्षण आवश्यक आहे.',season:'जून ते नोव्हेंबर',risks:'बॅक्टेरियल स्पॉट, पावडरी मिल्ड्यू आणि सनस्कॉल्ड'}
  },
  strawberry: {
    en:{title:'Strawberry',description:'Strawberry is a cool-season fruit crop that spreads by runners and produces fresh berries close to ground level. Mulch and good drainage keep fruit clean and reduce disease pressure.',season:'October to March',risks:'Leaf scorch, leaf spot and grey mould'},
    mr:{title:'स्ट्रॉबेरी',description:'स्ट्रॉबेरी हे थंड हवेतील फलपीक आहे. धावपळीयूभेनाट्याद्वारे झाडे पसरतात आणि जमिनीच्या पृष्ठभागाजवळ फळे देतात. मल्चिंग आणि चांगला निचरा फळे स्वच्छ ठेवण्यास मदत करतात.',season:'ऑक्टोबर ते मार्च',risks:'लीफ स्कॉर्च, लीफ स्पॉट आणि ग्रे मोल्ड'}
  }
};

let activeCrop = null;
const cropModal = document.getElementById('crop-modal');
const cropDialogImage = document.getElementById('crop-dialog-image');
const cropDialogTitle = document.getElementById('crop-dialog-title');
const cropDialogDescription = document.getElementById('crop-dialog-description');
const cropDialogSeason = document.getElementById('crop-dialog-season');
const cropDialogRisks = document.getElementById('crop-dialog-risks');

function paintCropModal() {
  if (!activeCrop || !cropModal) return;
  const detail = cropDetails[activeCrop][lang];
  cropDialogTitle.textContent = detail.title;
  cropDialogDescription.textContent = detail.description;
  cropDialogSeason.textContent = detail.season;
  cropDialogRisks.textContent = detail.risks;
  cropDialogImage.alt = detail.title + ' plant';
}

function openCropModal(key, card) {
  activeCrop = key;
  cropDialogImage.src = card.querySelector('img').src;
  paintCropModal();
  cropModal.hidden = false;
  document.body.style.overflow = 'hidden';
  cropModal.querySelector('.crop-dialog-close').focus();
}

function closeCropModal() {
  if (!cropModal) return;
  cropModal.hidden = true;
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-crop]').forEach(card => {
  card.addEventListener('click', () => openCropModal(card.dataset.crop, card));
});
document.querySelectorAll('[data-close-crop]').forEach(control => control.addEventListener('click', closeCropModal));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeCropModal(); });
document.addEventListener('cropguard:language', paintCropModal);
