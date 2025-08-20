 function scrollToFeatures() {
    const features = document.getElementById('features');
    if (features) {
      features.scrollIntoView({ behavior: 'smooth' });
    }
  }
  const toggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  toggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-theme');

    
    if(body.classList.contains('dark-theme')) {
      toggleBtn.textContent = '☀️'; 
    } else {
      toggleBtn.textContent = '🌙';
    }
  });


