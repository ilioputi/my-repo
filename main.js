const initialData = {
name: document.getElementById('user-name').textContent,
title: document.getElementById('user-title').textContent,
bio: document.getElementById('user-bio').textContent,
profileStyles: document.getElementById('user-profile').style.cssText
};


function updateName() {
    const nameInput = document.getElementById('name-input');
    const userName = document.getElementById('user-name');
    const newName = nameInput.value.trim();
    
    if (newName) {
        userName.textContent = newName;
    }
}


function updateTitle() {
    const titleInput = document.getElementById('title-input');
    const userTitle = document.getElementById('user-title');
    const newTitle = titleInput.value.trim();
    
    if (newTitle) {
        userTitle.textContent = newTitle;
    }
}

function updateBio() {
    const bioInput = document.getElementById('bio-input');
    const userBio = document.getElementById('user-bio');
    const newBio = bioInput.value.trim();
    
    if (newBio) {
        userBio.textContent = newBio;
    }
}

function highlightProfile() {
    const profile = document.getElementById('user-profile');
    profile.style.border = '2px solid #f39c12'; 
    profile.style.backgroundColor = '#fff8dc'; 
    profile.style.padding = '10px';
}


function resetProfile() {
    const profile = document.getElementById('user-profile');
    const name = document.getElementById('user-name');
    const title = document.getElementById('user-title');
    const bio = document.getElementById('user-bio');
    
    
    name.textContent = initialData.name;
    title.textContent = initialData.title;
    bio.textContent = initialData.bio;
    
    
    profile.style.cssText = initialData.profileStyles;
}