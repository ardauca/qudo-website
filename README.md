# Qudo Web Sitesi (`@qudomedia`)

Cloudflare Pages (`*.pages.dev`) için sıfır kurulumlu, tek sayfalık çapraz platform **Bio-Hub + Mini Marka Sitesi**.

## Özellikler
- **Sıcak Krem & İllüstrasyon Editorial Tema:** Qudo Baykuş maskotunun orijinal renk paleti ve optimize edilmiş WebP/PNG görselleri.
- **Akıllı Platform Sıralaması:** İzleyici `?from=tiktok`, `?from=instagram` veya `?from=youtube` linkinden (ya da referrer'dan) geldiğinde geldiği platformu alta alır (`Buradan geldin ✓`), diğer 2 platformu öne çıkarır (`Burada da takip et`).
- **Sıradaki Konuyu Öner Kutusu:** İzleyiciler sayfadan ayrılmadan konu fikri yazar; gönderiler `formsubmit.co` üzerinden doğrudan `thequdomedia@gmail.com` adresine düşer.
- **İş Birliği & Sponsorluk Kartı:** Tek tıkla e-posta kopyalama ve `mailto:` kısayolu.

---

## 1. Cloudflare Pages'e 2 Dakikada Yayınlama

### Yöntem A: Sürükle & Bırak (En Hızlı)
1. [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Proje adına örneğin **`qudo`** yaz (adresin `https://qudo.pages.dev` olur; müsait değilse `qudomedia` veya `qudotr` kullanabilirsin).
3. Bu klasörün (`qudo-website`) **içindeki** tüm dosya ve `assets/` klasörünü sürükleyip bırak.
4. **Deploy site** butonuna tıkla — SSL ve CDN otomatik açılır, **0 TL**.

### Yöntem B: GitHub ile Otomatik Yayın
1. Bu klasörü yeni bir GitHub reposuna yükle.
2. Cloudflare Pages'te **Connect to Git** seç → repoyu bağla.
3. Build command: *(boş bırak)* · Output directory: `/` (kök klasör).

---

## 2. Platform Bio'larına Eklenecek Akıllı Linkler

Site canlıya alındıktan sonra (örnek adres `https://qudo.pages.dev` varsayılarak) her platformun bio'suna **kendi özel parametreli** linkini koy:

- **TikTok Bio:** `https://qudo.pages.dev/?from=tiktok`
- **Instagram Bio:** `https://qudo.pages.dev/?from=instagram`
- **YouTube Kanal Bağlantısı:** `https://qudo.pages.dev/?from=youtube`

Bu sayede TikTok'tan tıklayan birine önce **YouTube ve Instagram**, YouTube'dan tıklayana önce **Instagram ve TikTok** önerilir.

---

## 3. İlk Seferlik Form Aktivasyonu (`FormSubmit`)

1. Site canlıya geçtikten sonra kendi sitenden **Sıradaki Video Ne Olsun?** formuna bir deneme fikri gönder.
2. `thequdomedia@gmail.com` kutuna FormSubmit'ten **1 seferlik onay maili** gelir (**Confirm / Activate Form**).
3. Onayladıktan sonra gelen tüm konu önerileri otomatik olarak `[Qudo Konu Önerisi] Yeni Video Fikri` başlığıyla doğrudan e-postana düşer.

*(Not: FormSubmit ilk aktivasyondan önce tarayıcıdan değil gerçek canlı URL üzerinden çalışır; spam koruması için gizli honeypot alanı mevcuttur.)*

---

## 4. Link veya Metin Güncelleme

Tüm marka bilgileri, linkler, e-posta ve açıklamalar tek bir dosyada tutulur: **[`config.js`](config.js)**.
Değişiklik yaptıktan sonra dosyayı Cloudflare Pages'e tekrar yüklemen (veya GitHub'a push etmen) yeterlidir.
