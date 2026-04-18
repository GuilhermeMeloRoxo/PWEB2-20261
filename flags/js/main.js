import { flags } from './flags.js';

const main = document.querySelector('main');

for (const flag of flags) {
    main.insertAdjacentHTML('beforeend', createFlags(flag))
}

function createFlags(flag) {
        return `<div class="flag col-2 my-2 text-center">
            <img src="https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/${flag.id}.svg" alt="${flag.name}">
            <p>${flag.name}</p>
        </div>`;
}
