const form = document.getElementById('login-form');

window.addEventListener('DOMContentLoaded', function () {
  const savedEmail = JSON.parse(localStorage.getItem('email'));
  const savedPassword = JSON.parse(localStorage.getItem('password'));

  if(savedEmail){
    document.getElementById('email').value = savedEmail;
  }
  if(savedPassword){
    document.getElementById('password').value = savedPassword;
  }
});

form.addEventListener('submit', function(e){

  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  localStorage.setItem('email', JSON.stringify(email));
  localStorage.setItem('password', JSON.stringify(password));
  
  alert("保存しました");

});