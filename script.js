document.addEventListener('DOMContentLoaded',function(){
  // Year
  document.getElementById('year').textContent = new Date().getFullYear();

  // Menu toggle (mobile)
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if(menuToggle){
    menuToggle.addEventListener('click',()=> nav.classList.toggle('open'))
  }

  // Theme toggle
  const themeToggle = document.getElementById('themeToggle');
  function setTheme(dark){
    document.body.classList.toggle('dark',!!dark);
    localStorage.setItem('clinic-dark', !!dark);
  }
  const saved = localStorage.getItem('clinic-dark') === 'true';
  setTheme(saved);
  themeToggle?.addEventListener('click', ()=> setTheme(!document.body.classList.contains('dark')));

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const target = document.querySelector(this.getAttribute('href'));
      if(target){e.preventDefault();target.scrollIntoView({behavior:'smooth',block:'start'});nav.classList.remove('open')}
    })
  })

  // Form validation
  const form = document.getElementById('appointmentForm');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      let valid = true;
      const name = document.getElementById('name');
      const phone = document.getElementById('phone');
      const email = document.getElementById('email');
      const doctor = document.getElementById('doctor');
      const date = document.getElementById('date');
      const time = document.getElementById('time');

      // reset errors
      document.querySelectorAll('.error').forEach(el=>el.textContent='');

      if(!name.value.trim()){document.getElementById('err-name').textContent='Please enter a name.'; valid=false}

      const phoneRe = /^\+?[0-9\s\-]{7,20}$/;
      if(!phoneRe.test(phone.value.trim())){document.getElementById('err-phone').textContent='Enter a valid phone.'; valid=false}

      const emailRe = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
      if(!emailRe.test(email.value.trim())){document.getElementById('err-email').textContent='Enter a valid email.'; valid=false}

      if(!doctor.value){document.getElementById('err-doctor').textContent='Please select a doctor.'; valid=false}
      if(!date.value){document.getElementById('err-date').textContent='Please select a date.'; valid=false}
      if(!time.value){document.getElementById('err-time').textContent='Please select a time.'; valid=false}

      if(!valid) return;

      // Simulate submission (replace with API call as needed)
      const success = document.getElementById('formSuccess');
      success.textContent = 'Thank you — your appointment request has been received. We will contact you to confirm.';
      form.reset();
      setTimeout(()=> success.textContent = '',6000);
    })
  }
});
