export const scrollToAbout = () => {
  const section = document.getElementById('about');
  if (section) {
    section.scrollIntoView({ behavior: 'smooth' });
  }
};
