const Form = document.querySelector('form');
const Input = document.querySelector('.distance');

const Men = document.querySelector('.men__t');
const bike = document.querySelector('.bike__t');
const car = document.querySelector('.car__t');
const plane = document.querySelector('.plane__t');

Form.addEventListener('submit', (e) => {
    e.preventDefault();

    const distanceForm = Number(Input.value.trim());

    if (!distanceForm) return alert('Masofani kiriting!');

    const manSpeed = 3.6;
    const bikeSpeed = 20;
    const carSpeed = 70;
    const planeSpeed = 800;

    Men.innerHTML = (distanceForm / manSpeed).toFixed(1) + ' soat';
    bike.innerHTML = (distanceForm / bikeSpeed).toFixed(1) + ' soat';
    car.innerHTML = (distanceForm / carSpeed).toFixed(1) + ' soat';
    plane.innerHTML = (distanceForm / planeSpeed).toFixed(1) + ' soat';
});
