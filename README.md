# Günlük Takip

İngilizce çalışması, su, yemek ve sporu günlük olarak kaydetmek için basit bir HTML uygulaması.

## Canlı adres (iPhone / iPad)

**https://melikesenn.github.io/gunluk-takip/**

Safari’de aç. İstersen **Paylaş → Ana Ekrana Ekle** ile kısayol oluşturabilirsin; uygulama gibi tam ekran açılır ama App Store’dan kurulum gerekmez.

- Veriler **o telefonun Safari tarayıcısında** saklanır.
- Gizli sekmede açarsan kayıtlar kalıcı olmaz.
- Safari ayarlarından site verilerini temizlersen kayıtlar silinir. Ara ara **Dışa aktar** ile JSON yedeği al.
- Bilgisayarda girdiğin eski kayıtlar varsa: bilgisayarda **Dışa aktar** → telefonda **İçe aktar**.

## Neler var?

- Tarih seçimi (her gün ayrı kayıt)
- İngilizce: aktivite, dakika, not
- Her gün 5 farklı İngilizce kelime (110 kelimelik havuz): Türkçe anlam, örnek cümle, sesli okuma, “öğrendim” işareti
- Öğrenme arşivi: “Öğrendim” dediğin kelimeler tarihiyle listelenir, arşivden çıkarabilirsin
- Arşiv quiz: öğrendiğin kelimelerden 4 seçenekli tekrar testi (10 soruya kadar)
- Su: ml girişi + hızlı ekleme düğmeleri + kiloya göre hedef çubuğu (35 ml/kg, en az 1500 ml)
- Yemek: kahvaltı / öğle / akşam / ara öğün + kalori + hazır yemek listesi
- Kendi yemek listesi: ad + kcal ekle, “Kendi yemeklerim” altında biriktir, ✕ ile çıkar
- Spor: tür ve dakika; kalori girilmezse MET tablosuyla tahmin
- Enerji dengesi: profil (yaş, boy, kilo, hedef, aktivite), BMR/TDEE, alınan–harcanan–açık
- Günlük değerlendirme: su/yemek/spor yorumu, uyarılar, toplam açık ve hedefe tahmini tarih
- Gidişat: seçtiğin tarih aralığında gün gün su, İngilizce, öğün, spor ve enerji dengesi; aya ve güne tıklayarak inceleme
- JSON olarak dışa/içe aktarma (yedek) — günlük kayıtlar, profil, kendi yemek listen, öğrenme arşivin ve quiz planların birlikte
- Veriler tarayıcıda `localStorage` içinde tutulur

## Yerelde çalıştırma

Klasörün içinde basit bir sunucu başlat:

```sh
python -m http.server 8000
```

Sonra tarayıcıda `http://localhost:8000` aç.

Alternatif olarak `index.html` dosyasına çift tıklayarak da açabilirsin; ancak bazı tarayıcılarda dosya modunda davranış farklı olabilir.

## GitHub Pages'e yükleme

Bu proje zaten **melikesenn/gunluk-takip** deposunda ve GitHub Pages’te yayında:

```text
https://melikesenn.github.io/gunluk-takip/
```

Bundan sonraki değişiklikler için `main` dalına push yeterlidir; GitHub Pages otomatik güncellenir:

```sh
git add .
git commit -m "Değişiklik açıklaması"
git push
```

Sıfırdan başka bir hesapta yayınlamak istersen:

1. GitHub'da yeni bir repo oluştur (örn. `gunluk-takip`).
2. Bu klasördeki dosyaları repoya ekle:

```sh
git init
git add .
git commit -m "Günlük takip uygulaması"
git branch -M main
git remote add origin https://github.com/KULLANICI_ADIN/gunluk-takip.git
git push -u origin main
```

3. GitHub'da repoya gir → **Settings** → **Pages**.
4. **Build and deployment** altında **Source** olarak **Deploy from a branch** seç.
5. Branch: `main`, klasör: `/ (root)` seç ve **Save**.
6. Birkaç dakika sonra uygulama şu adreste açılır:

```text
https://KULLANICI_ADIN.github.io/gunluk-takip/
```

## Önemli not

Veriler yalnızca kullandığın tarayıcıda saklanır. Telefon ve bilgisayar arasında otomatik senkron olmaz. Cihaz değiştirirken **Dışa aktar** ile yedek alıp diğer cihazda **İçe aktar** kullanabilirsin.

Ortak/gerçek senkronizasyon istiyorsan bir backend (örn. Supabase, Firebase) eklenmesi gerekir.

## Kendi yemeklerini ekleme

Yemek kartında **“Kendi yemek listem”** bölümünü aç:

1. Yemek adını yaz — porsiyonu da yazmak en iyisi: `Mercimek çorbası, 1 kase`
2. İnternetten bulduğun kaloriyi yaz: `180`
3. **Ekle** (veya Enter)

Yemek, üstteki listede **“Kendi yemeklerim”** grubunda görünür. Seçince kalori otomatik dolar. Chip’e tıklayınca forma gelir, **✕** ile listeden çıkarabilirsin. Liste tarayıcıda saklanır ve JSON yedeğine de dahil edilir.

## Arşiv quiz

İngilizce kartında **Öğrenme arşivim** bölümünü aç, **Quiz başlat** düğmesine bas. Öğrendiğin kelimelerden rastgele en fazla 10 soru gelir; her soruda 4 Türkçe anlam seçeneği vardır. Doğru/yanlış anında gösterilir, sonunda skor ve **Tekrar dene** çıkar. Arşivde kelime yoksa önce **Öğrendim** ile kelime işaretle.

## Gidişat (gün gün geçmiş)

**📅 Gidişat** kartı seçtiğin aralıktaki her günü listeler:

- Gün satırında su, İngilizce, öğün sayısı/kalorisi, spor ve enerji açığı görünür.
- Gelecek günler **“henüz gelmedi”**, kayıtsız geçmiş günler **“kayıt yok”** olarak işaretlenir.
- Aylar açılır/kapanır; bir güne tıklayınca üstteki tarih o güne geçer ve o günün kayıtlarını düzenleyebilirsin.
- **Son 7 gün**, **Son 30 gün** ve **Hedefe kadar** düğmeleriyle aralığı hızlıca değiştir; tarihleri elle de seçebilirsin.

Hedef tarih varsayılan olarak **29 Şubat 2028**'dir; 2027 artık yıl olmadığı için 29 Şubat 2027 yoktur. Profil bölümünden hedef tarihi değiştirebilirsin.

## Kalori hesabı hakkında

- **Alınan:** Yemek kartındaki hazır listeden seçersen kalori otomatik gelir; porsiyon farklıysa değeri düzeltebilirsin. Kendi yemeğini yazarsan paket/uygulama kalorisini gir. Kalori girilmeyen öğünler listede **“kalori girilmedi”** olarak görünür; **+ kcal** düğmesiyle sonradan ekleyebilirsin.
- **Harcanan:** Bazal metabolizma (Mifflin-St Jeor) × aktivite katsayısı + spor. Spor kalorisi boş bırakılırsa MET tablosuyla tahmin edilir, kayda yazılır ve **(tahmini)** etiketiyle gösterilir.
- **Açık:** Harcanan − alınan. 7700 kcal ≈ 1 kg yağ kabul edilir.
- Spor ayrıca eklendiği için aktivite düzeyini günlük hareketine göre seç; çift sayım olmasın.
- Bunlar tahmindir, tıbbi tavsiye değildir.
