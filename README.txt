Setup (Windows CMD)
1. Install dependencies: python -m pip install -r requirements.txt
2. Run: python app.py
3. Open http://127.0.0.1:5000

Use the header selector to switch between English and Marathi, and the theme button to switch between day and night. Both preferences are saved in this browser.

Image detection uses the trained files in models/:
- crop/crop_model.pth and crop/crop_feature_profiles.npz identify supported crops and reject uncertain or out-of-distribution photos.
- best_resnet18_disease.pth predicts disease for the accepted crop.
- resnet18_class_mapping.json contains the disease label mapping.
The crop stage supports Soybean, Corn, Grape, Tomato, Potato, Bell pepper, and Strawberry. Use a clear, close photo of one leaf; rejected photos do not receive a disease result.

After a successful diagnosis, select “Download PDF” to save a report file directly. It includes the uploaded photo, crop and disease predictions, confidence scores, alternate predictions, timestamp, and diagnostic disclaimer. “Print / Save as PDF” opens the print dialog as an alternative.

Sign-in and account setup
- The Home page remains public. Detect, History, Model, About, predictions, and the chatbot require a signed-in account.
- Register with your name, date of birth, mobile number, and a password of at least 12 characters. Passwords are stored as hashes.
- CropGuard does not request or store Aadhaar numbers. Your mobile number is used for account access.
- Set a stable session secret in the same Windows Command Prompt before starting the backend:
  set SESSION_SECRET=your-long-random-session-secret
  python app.py
- For production, use HTTPS and set SESSION_COOKIE_SECURE=true.
- Account data is stored in instance/cropguard.sqlite3. Scan history is kept in this browser and separated by signed-in account.

To replace the page photos, put hero.jpg (blurred page background) and leaf.jpg (home scan card) in static/.

Chatbot key (get a free Gemini key in Google AI Studio):
   set AI_PROVIDER=gemini
   set AI_API_KEY=your_key
   set AI_MODEL=gemini-2.5-flash        (check AI Studio for current model names)
   For Grok:    set AI_PROVIDER=openai  set AI_BASE_URL=https://api.x.ai/v1  set AI_API_KEY=...  set AI_MODEL=<grok model>
   For ChatGPT: set AI_PROVIDER=openai  set AI_API_KEY=...  set AI_MODEL=<openai model>
Never put the API key in HTML or JavaScript files.
