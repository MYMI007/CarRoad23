
# Google ve Facebook Girişi İçin Kurulum Rehberi (Firebase)

Sitenizde "Google ile Giriş Yap" butonunun gerçekten çalışması ve kullanıcıları Google'a yönlendirmesi için bu ayarları yapmanız gerekir. Bu işlem ücretsizdir.

### Adım 1: Firebase Projesi Oluşturma
1. [firebase.google.com](https://firebase.google.com/) adresine gidin ve Google hesabınızla giriş yapın.
2. Sağ üstteki **"Go to console"** butonuna tıklayın.
3. **"Add project"** veya **"Create a project"** butonuna basın.
4. Proje adı olarak `car-road-app` yazın ve devam edin.
5. Google Analytics seçeneğini kapatıp **"Create project"** diyebilirsiniz.

### Adım 2: Web Uygulaması Ekleme
1. Proje oluşturulunca açılan sayfada, orta kısımdaki **Webikonuna** (`</>`) tıklayın.
2. Uygulama takma adına `Car Road Web` yazın.
3. **"Register app"** butonuna basın.
4. Size verilen kodlar arasında `const firebaseConfig = { ... }` kısmını göreceksiniz. Bu sayfayı açık tutun veya bu kodları bir yere not edin.

### Adım 3: Giriş Yöntemlerini Açma
1. Sol menüden **"Build"** -> **"Authentication"** seçeneğine tıklayın.
2. **"Get started"** butonuna basın.
3. **"Sign-in method"** sekmesinde **"Google"** seçeneğine tıklayın.
4. Sağ üstteki **Enable** anahtarını açın.
5. **Project support email** kısmından kendi mailinizi seçin ve **Save** butonuna basın.
   *(Facebook için de benzer şekilde Facebook Developer hesabı gerekir, şimdilik Google ile başlamanız yeterlidir.)*

### Adım 4: Ayarları Projeye Ekleme
Bilgisayarınızdaki proje klasöründe `.env` adında bir dosya oluşturun (yoksa) ve aşağıdaki bilgileri `firebaseConfig` içinden alıp yapıştırın:

```env
VITE_FIREBASE_API_KEY=AIzaSy... (Buraya kendi apiKey'inizi yapıştırın)
VITE_FIREBASE_AUTH_DOMAIN=car-road-app.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=car-road-app
VITE_FIREBASE_STORAGE_BUCKET=car-road-app.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

### Adım 5: (Önemli) Domain İzni
Uygulamayı canlıya (Netlify/Vercel) yüklediğinizde, site adresinizi Firebase'e tanıtmalısınız.
1. Firebase Konsolunda **Authentication** -> **Settings** -> **Authorized domains** kısmına gidin.
2. **"Add domain"** diyerek sitenizin adresini (örn: `car-road.netlify.app`) ekleyin.

Bu işlemleri yaptıktan sonra projenizi tekrar çalıştırın (`npm run dev`). Artık Google butonu sizi gerçek giriş ekranına yönlendirecektir!
