document.addEventListener('DOMContentLoaded', () => {
  // === DOM элементы ===
  const gallery = document.getElementById('gallery');
  const addPopup = document.getElementById('add-popup');
  const openAddFormButton = document.getElementById('open-add-form');
  const closeAddButton = document.getElementById('close-add');
  const addPhotoForm = document.getElementById('add-photo-form');
  const yearFilter = document.getElementById('year-filter');
  const searchTitle = document.getElementById('search-title');
  const tagsList = document.getElementById('tags-list');

  const viewPopup = document.getElementById('view-popup');
  const closeViewButton = document.getElementById('close-view');

  // === Данные ===
  let photos = []; // Массив объектов с данными фото
  let likes = new Map(); // Map для хранения лайков (ключ - URL фото)
  let tagToPhotos = new Map(); // Map для хранения соответствия тегов и фото
  let activeTag = null; // Текущий активный тег

  // === Функции LocalStorage ===
  const saveToLocalStorage = () => {
    localStorage.setItem('photos', JSON.stringify(photos));
    localStorage.setItem('likes', JSON.stringify(Array.from(likes.entries())));
  };

  const loadFromLocalStorage = () => {
    const storedPhotos = localStorage.getItem('photos');
    const storedLikes = localStorage.getItem('likes');

    if (storedPhotos) {
      photos = JSON.parse(storedPhotos);
    }
    if (storedLikes) {
      likes = new Map(JSON.parse(storedLikes));
    }

    // Восстановление tagToPhotos из photos
    photos.forEach(photo => {
      if (photo.tags) {
        photo.tags.forEach(tag => {
          if (!tagToPhotos.has(tag)) {
            tagToPhotos.set(tag, new Set());
          }
          tagToPhotos.get(tag).add(photo.url);
        });
      }
    });
  };

  // === Функции ===

  // --- Открытие/закрытие popup ---
  const openPopup = (popup) => {
    popup.classList.remove('hidden');
  };

  const closePopup = (popup) => {
    popup.classList.add('hidden');
  };

  // --- Создание DOM элемента карточки фото ---
  const createPhotoCard = (photo) => {
    const card = document.createElement('div');
    card.classList.add('photo-card');
    card.innerHTML = `
      <div class="photo-thumb" style="background-image: url('${photo.url}')"></div>
      <div class="photo-info">
        <h3>${photo.title}</h3>
        <p class="location">${photo.location || ''}</p>
        <span class="year">${photo.year}</span>
      </div>
    `;
    card.addEventListener('click', () => openViewPopup(photo));
    return card;
  };


  // --- Рендер галереи фото ---
  const renderGallery = () => {
    gallery.innerHTML = ''; // Очищаем галерею
    const filteredPhotos = filterPhotos();

    filteredPhotos.forEach(photo => {
      const card = createPhotoCard(photo);
      gallery.appendChild(card);
    });
  };

  // --- Фильтрация фото ---
  const filterPhotos = () => {
    let filtered = [...photos];

    // 1. Поиск по названию
    const searchTerm = searchTitle.value.toLowerCase();
    if (searchTerm) {
      filtered = filtered.filter(photo =>
        photo.title.toLowerCase().includes(searchTerm)
      );
    }

    // 2. Фильтр по году
    const selectedYear = yearFilter.value;
    if (selectedYear !== 'all') {
      filtered = filtered.filter(photo => photo.year === selectedYear);
    }

    // 3. Фильтр по тегу
    if (activeTag) {
      filtered = filtered.filter(photo => {
        return tagToPhotos.get(activeTag).has(photo.url);
      });
    }

    return filtered;
  };

  // --- Обновление списка годов в фильтре ---
  const updateYearFilter = () => {
    const years = ['all', ...new Set(photos.map(photo => photo.year))];
    yearFilter.innerHTML = ''; // Очищаем фильтр
    years.forEach(year => {
      const option = document.createElement('option');
      option.value = year;
      option.textContent = year === 'all' ? 'Все годы' : year;
      yearFilter.appendChild(option);
    });
  };

  // --- Обновление списка тегов в sidebar ---
  const updateTagsList = () => {
    tagsList.innerHTML = ''; // Очищаем список тегов

    const allTags = new Set();
    for (const photo of photos) {
      if (photo.tags) {
        photo.tags.forEach(tag => allTags.add(tag));
      }
    }

    const sortedTags = Array.from(allTags).sort();

    sortedTags.forEach(tag => {
      const tagItem = document.createElement('li');
      tagItem.classList.add('tag-item');
      tagItem.textContent = tag;
      tagItem.addEventListener('click', () => handleTagClick(tag));
      tagsList.appendChild(tagItem);
    });
  };

  // --- Обработчик клика по тегу ---
  const handleTagClick = (tag) => {
    //сброс поиска и фильтра по годам
    searchTitle.value = '';
    yearFilter.value = 'all';

    if (activeTag === tag) {
      activeTag = null; // Сброс активного тега
    } else {
      activeTag = tag; // Установка активного тега
    }

    // Обновление подсветки тегов
    const tagItems = document.querySelectorAll('.tag-item');
    tagItems.forEach(item => {
      if (item.textContent === tag && activeTag === tag) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    renderGallery();
  };

  // --- Добавление нового фото ---
  const addPhoto = (event) => {
    event.preventDefault(); // Предотвращаем отправку формы

    const url = document.getElementById('photo-url').value;
    const title = document.getElementById('photo-title').value;
    const location = document.getElementById('photo-location').value;
    const year = document.getElementById('photo-year').value;
    const tagsInput = document.getElementById('photo-tags').value;
    const description = document.getElementById('photo-description').value;

    const tags = tagsInput ? tagsInput.split(',').map(tag => tag.trim()) : [];

    const newPhoto = {
      url,
      title,
      location,
      year,
      tags,
      description
    };

    photos.push(newPhoto);

    // Обновляем tagToPhotos
    tags.forEach(tag => {
      if (!tagToPhotos.has(tag)) {
        tagToPhotos.set(tag, new Set());
      }
      tagToPhotos.get(tag).add(url);
    });


    renderGallery();
    updateYearFilter();
    updateTagsList();
    closePopup(addPopup);
    addPhotoForm.reset(); // Очищаем форму
    saveToLocalStorage();
  };

  // ===  View Popup ===
  const openViewPopup = (photo) => {
    const popupImage = document.getElementById('popup-image');
    const popupTitle = document.getElementById('popup-title');
    const popupLocation = document.getElementById('popup-location');
    const popupYear = document.getElementById('popup-year');
    const popupTags = document.getElementById('popup-tags');
    const popupDescription = document.getElementById('popup-description');
    const popupLikeButton = document.getElementById('popup-like');
    const popupLikeCount = document.getElementById('popup-like-count');

    // Заполняем контентом
    popupImage.src = photo.url;
    popupImage.alt = photo.title;
    popupTitle.textContent = photo.title;
    popupLocation.textContent = photo.location || '';
    popupYear.textContent = photo.year;
    popupDescription.textContent = photo.description || '';

    // Теги
    popupTags.innerHTML = '';
    if (photo.tags) {
      photo.tags.forEach(tag => {
        const tagElement = document.createElement('span');
        tagElement.classList.add('view-tag');
        tagElement.textContent = tag;
        popupTags.appendChild(tagElement);
      });
    }

    // Лайки
    const likeCount = likes.get(photo.url) || 0;
    popupLikeCount.textContent = likeCount;
    popupLikeButton.classList.toggle('liked', likeCount > 0);

    popupLikeButton.onclick = () => {
      const currentLikes = likes.get(photo.url) || 0;
      likes.set(photo.url, currentLikes > 0 ? 0 : 1); // Toggle like
      const newLikeCount = likes.get(photo.url) || 0;
      popupLikeCount.textContent = newLikeCount;
      popupLikeButton.classList.toggle('liked', newLikeCount > 0);
      saveToLocalStorage();
    };


    openPopup(viewPopup);
  };

  // === Обработчики событий ===
  openAddFormButton.addEventListener('click', () => openPopup(addPopup));
  closeAddButton.addEventListener('click', () => closePopup(addPopup));
  closeViewButton.addEventListener('click', () => closePopup(viewPopup));
  addPhotoForm.addEventListener('submit', addPhoto);

  yearFilter.addEventListener('change', () => {
    activeTag = null;
    const tagItems = document.querySelectorAll('.tag-item');
    tagItems.forEach(item => item.classList.remove('active'));
    renderGallery();
  });
  searchTitle.addEventListener('input', () => {
    activeTag = null;
    const tagItems = document.querySelectorAll('.tag-item');
    tagItems.forEach(item => item.classList.remove('active'));
    renderGallery()
  });

  // === Инициализация ===
  loadFromLocalStorage();
  renderGallery();
  updateYearFilter();
  updateTagsList();
});