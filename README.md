# Özel Bilgilerim (Chrome MV3 Extension)

React + Vite ile geliştirilmiş, verileri cihazınızda AES-GCM ile şifreleyip chrome.storage.local içinde saklayan bir eklenti.

## Kurulum

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. Derleyin:

```bash
npm run build
```

3. Chrome'a yükleyin:
- Chrome > Geliştirici Modu > Paketlenmemiş öğe yükle
- dist klasörünü seçin

## Geliştirme

```bash
npm run dev
```

Geliştirme sırasında index.html popup olarak çalışır. Değişiklikleri görmek için eklentiyi yeniden yükleyin.

## Güvenlik Notu
- Ana parolanızı unutmayın; unutursanız veriler çözülemez.
- Veriler cihazda şifreli tutulur; senkronizasyon yapılmaz.
