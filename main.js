const originalStyles = {
backgroundColor: '',
width: '',
height: '',
borderRadius: '',
boxShadow: ''
};

function changeColor() {
    const element = document.getElementById('style-demo');
    element.style.backgroundColor = 'lightblue';
}

function changeSize() {
    const element = document.getElementById('style-demo');
    element.style.width = '300px';
    element.style.height = '100px';
}

function addBorder() {
    const element = document.getElementById('style-demo');
    element.style.borderRadius = '10px';
    element.style.boxShadow = '2px 2px 10px rgba(0,0,0,0.3)';
}

function resetStyles() {
    const element = document.getElementById('style-demo');
    element.style.backgroundColor = originalStyles.backgroundColor;
    element.style.width = originalStyles.width;
    element.style.height = originalStyles.height;
    element.style.borderRadius = originalStyles.borderRadius;
    element.style.boxShadow = originalStyles.boxShadow;
}


window.onload = () => {
    const element = document.getElementById('style-demo');
    originalStyles.backgroundColor = element.style.backgroundColor;
    originalStyles.width = element.style.width;
    originalStyles.height = element.style.height;
    originalStyles.borderRadius = element.style.borderRadius;
    originalStyles.boxShadow = element.style.boxShadow;
};