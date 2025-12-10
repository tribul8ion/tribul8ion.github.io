# 🖼️ Banners Documentation

## Обзор баннеров

В папке `src/img/banners/` находятся анимированные GIF баннеры для вкладок стартпейджа.

## Текущие баннеры в конфиге

### Вкладки из userconfig.js:
1. **Social** - `banner_01.gif`
2. **Bookmarks** - `banner_02.gif`  
3. **Tech** - `banner_03.gif`

## Доступные баннеры

### Основные баннеры (banner_01 - banner_18):
- `banner_01.gif` - 599KB
- `banner_02.gif` - 730KB
- `banner_03.gif` - 851KB
- `banner_04.gif` - 696KB
- `banner_05.gif` - 98KB
- `banner_06.gif` - 216KB
- `banner_07.gif` - 241KB
- `banner_08.gif` - 1.3MB
- `banner_09.gif` - 2.2MB
- `banner_10.gif` - 2.4MB
- `banner_11.gif` - 679KB
- `banner_12.gif` - 211KB
- `banner_13.gif` - 182KB
- `banner_14.gif` - 540KB
- `banner_15.gif` - 47KB
- `banner_16.gif` - 416KB
- `banner_17.gif` - 804KB
- `banner_18.gif` - 988KB

### Дополнительные баннеры:
- `4s.gif` - 2.5MB
- `5.gif` - 819KB
- `8a21c069f217aeded9101b119b2251d3.gif` - 2.1MB
- `asd.gif` - 935KB
- `asdzxc.gif` - 747KB
- `fgdf.gif` - 3.0MB
- `gdfg.gif` - 879KB
- `gif.gif` - 148KB
- `gif1.gif` - 347KB
- `gif16.gif` - 607KB
- `gif2.gif` - 159KB
- `gif4.gif` - 1.5MB
- `gif5.gif` - 935KB
- `gif5123.gif` - 3.3MB
- `ythhrty.gif` - 503KB

## Как изменить баннеры

### 1. Изменить баннер для существующей вкладки:
```javascript
// В userconfig.js
{
  name: 'social',
  background_url: 'src/img/banners/banner_04.gif', // Изменить на нужный баннер
  // ...
}
```

### 2. Добавить новую вкладку с баннером:
```javascript
// В userconfig.js
{
  name: 'new-tab',
  background_url: 'src/img/banners/banner_05.gif',
  categories: [
    // ...
  ]
}
```

### 3. Использовать дополнительный баннер:
```javascript
{
  name: 'custom-tab',
  background_url: 'src/img/banners/gif1.gif',
  categories: [
    // ...
  ]
}
```

## Тестирование баннеров

Используйте `test-banners.html` для:
- Просмотра всех доступных баннеров
- Проверки загрузки баннеров
- Тестирования новых баннеров

### Консольные команды:
```javascript
// Тестировать конкретный баннер
testBanner("src/img/banners/banner_01.gif");

// Проверить все текущие баннеры
currentBanners.forEach(banner => testBanner(banner.path));
```

## Рекомендации

### Размер файлов:
- **Малые** (< 500KB): banner_05.gif, banner_12.gif, banner_13.gif, banner_15.gif
- **Средние** (500KB - 1MB): banner_01.gif, banner_02.gif, banner_03.gif, banner_04.gif, banner_06.gif, banner_07.gif, banner_11.gif, banner_14.gif, banner_16.gif
- **Большие** (> 1MB): banner_08.gif, banner_09.gif, banner_10.gif, banner_17.gif, banner_18.gif

### Производительность:
- Используйте малые и средние баннеры для лучшей производительности
- Большие баннеры могут замедлить загрузку страницы
- Тестируйте баннеры на разных устройствах

### Стиль:
- Баннеры должны соответствовать тематике вкладки
- Учитывайте цветовую схему темы
- Анимация не должна отвлекать от контента
