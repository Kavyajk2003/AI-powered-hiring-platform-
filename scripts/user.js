// Simulated user role – replace this value dynamically based on login later
let userRole = 'recruiter'; // Change to 'seeker' for job seekers

document.addEventListener("DOMContentLoaded", () => {
  const dynamicLink = document.getElementById('dynamicLink');

  if (userRole === 'recruiter') {
    dynamicLink.textContent = 'Candidates';
    dynamicLink.href = '/candidates';
  } else {
    dynamicLink.textContent = 'Recruiters';
    dynamicLink.href = '/recruiters';
  }
});
