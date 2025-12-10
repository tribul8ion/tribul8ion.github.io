# Изменения и настройки для улучшения отображения

## 1. Увеличение ширины панели категорий

**Файл:** [src/components/tabs/tabs.component.js](file:///d:/dawn-master/catppuccin-startpage-main/src/components/tabs/tabs.component.js)

**Изменение:**
```css
#panels {
    border-radius: 5px 0 0 5px;
    width: 90%;
    max-width: 1400px;  /* Было: 1200px */
    height: 450px;
    right: 0;
    left: 0;
    top: 0;
    bottom: 0;
    margin: auto;
    box-shadow: 0 5px 10px rgba(0, 0, 0, .2);
    background: ${CONFIG.palette.base};
}
```

**Описание:** Увеличена максимальная ширина панели с 1200px до 1400px для лучшего использования пространства на больших экранах.

## 2. Настройка фоновых изображений

### А. Inline стили для фонов категорий

**Файл:** [src/components/tabs/tabs.component.js](file:///d:/dawn-master/catppuccin-startpage-main/src/components/tabs/tabs.component.js)

**Метод:** [Category.getBackgroundStyle](file:///d:/dawn-master/catppuccin-startpage-main/src/components/tabs/tabs.component.js#L78-L80) (строка 79)

**Текущие настройки:**
```javascript
static getBackgroundStyle(url) {
  return `style="background-image: url(${url}); background-repeat: no-repeat; background-size: contain;"`;
}
```

**Возможные варианты настройки background-size:**
- `contain` - изображение целиком помещается в контейнер (сохраняя пропорции)
- `cover` - изображение покрывает весь контейнер (может обрезаться)
- `auto` - оригинальный размер изображения
- конкретные размеры: `100% 100%`, `800px`, `auto 500px` и т.д.

### Б. CSS стили для фонов категорий

**Файл:** [src/components/tabs/tabs.component.js](file:///d:/dawn-master/catppuccin-startpage-main/src/components/tabs/tabs.component.js)

**Стили:** [.categories ul](file:///d:/dawn-master/catppuccin-startpage-main/src/components/tabs/tabs.component.js#L175-L184) (строки 175-184)

**Текущие настройки:**
```css
.categories ul {
    --panelbg: transparent;
    --flavour: var(--accent);
    width: 100%;
    height: 100%;
    right: 100%;
    background: var(--bg-primary) url("../img/bg-1.gif") repeat left;
    transition: all .6s;
    # animation: scroll 25s ease-in-out infinite;
}
```

**Возможные параметры для настройки:**
- `background-repeat` - повторение фона (repeat, no-repeat, repeat-x, repeat-y)
- `background-size` - размер фона (contain, cover, auto, конкретные значения)
- `background-position` - позиция фона (left, center, right, top, bottom, конкретные значения)

## 3. Файлы фоновых изображений

Фоновые изображения определяются в файле конфигурации [userconfig.js](file:///d:/dawn-master/catppuccin-startpage-main/userconfig.js):

```javascript
tabs: [
  {
    name: 'social',
    background_url: 'src/img/banners/gif1.gif',  // <-- Этот файл используется как фон
    categories: [...]
  },
  {
    name: 'bkmrks',
    background_url: 'src/img/banners/banner_02.gif',  // <-- Этот файл используется как фон
    categories: [...]
  },
  {
    name: 'tech',
    background_url: 'src/img/banners/banner_03.gif',  // <-- Этот файл используется как фон
    categories: [...]
  }
]
```

## 4. Рекомендации по настройке

Для лучшего отображения фоновых изображений можно попробовать следующие варианты:

1. **Для точного соответствия размеров:**
   ```css
   background-size: 100% 100%;
   ```

2. **Для заполнения всего пространства (может обрезать изображение):**
   ```css
   background-size: cover;
   ```

3. **Для сохранения пропорций с возможностью обрезки:**
   ```css
   background-size: cover;
   background-position: center;
   ```

4. **Для повторения узора:**
   ```css
   background-repeat: repeat;
   background-size: auto;
   ```