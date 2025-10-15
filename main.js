document.querySelector('.btn').onclick = function(){
    document.querySelector('.navbar').classList.toggle('bg-dark');
    document.querySelector('.navbar').classList.toggle('navbar-dark');
    document.querySelector('body').classList.toggle('bg-dark');
    document.querySelectorAll('.card').forEach(card => {
    card.classList.toggle('bg-dark');
    card.classList.toggle('text-white');
  });
}