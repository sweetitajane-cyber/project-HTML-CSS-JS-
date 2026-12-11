const form=document.getElementById('loginform');
const wrapper =document.getElementById('wrapper');

form.username.addEventListener('focus', () => wrapper.classList.remove('look-side'));
form.username.addEventListener('blur', () => wrapper.classList.remove('look-side'));

form.password.addEventlistener('focus', () => wrapper.classList.add('hide-eyes'));
form.password.addEventListener('blur', () => wrapper.classList.remove('hide-eyes'));

form.addEventListener('submit',functio(e){
    e.preventDefault();
    const userc=this.username.value.trim();
    const pass =this.password.value;

    if(!user || !pass){
        alert('Dono fields bharo!');
        return;
    }
    alert('Welcome,'+ user+'!');
});
