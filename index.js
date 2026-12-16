import { updateCanvas } from './algorithm.js';

const upload = document.getElementById("upload");
const printButton = document.getElementById("printButton");
const fillInDots = document.getElementById("fillInDots");
const densityValue = document.getElementById("densityValue");
const colorPalletCount = document.getElementById("colorPalletCount");
const fillInDotsLabel = document.getElementById("fillInDotsLabel");
const densityValueLabel = document.getElementById("densityValueLabel");
const colorPalletCountLabel = document.getElementById("colorPalletCountLabel");
export const outputCanvas = document.getElementById("outputCanvas");

const aTestLabel = document.getElementById('aTestLabel')
const aTestInput = document.getElementById('aTest')
const bTestLabel = document.getElementById('bTestLabel')
const bTestInput = document.getElementById('bTest')
const cTestLabel = document.getElementById('cTestLabel')
const cTestInput = document.getElementById('cTest')
const dTestLabel = document.getElementById('dTestLabel')
const dTestInput = document.getElementById('dTest')
const eTestLabel = document.getElementById('eTestLabel')
const eTestInput = document.getElementById('eTest')
const fTestLabel = document.getElementById('fTestLabel')
const fTestInput = document.getElementById('fTest')

export let image;
export const ctx = outputCanvas.getContext('2d');

export function getDotDensity() {
    return Number(densityValue.value) 
}
export function getColorPalletCount() {
    return Number(colorPalletCount.value)
}
export function getFillInDots() {
    return fillInDots.checked
}

densityValue.addEventListener('change', () => {
    densityValueLabel.innerHTML = `Density (${densityValue.value})`;
    updateCanvas()
})
fillInDots.addEventListener('change', () => {
    fillInDotsLabel.innerHTML = `Render (${!fillInDots.checked ? "Fill in Dots" : "Blank Letters"})`;
    updateCanvas()
})
colorPalletCount.addEventListener('change', () => {
    colorPalletCountLabel.innerHTML = `Color Pallet Count (${colorPalletCount.value})`;
    updateCanvas()
})

upload.addEventListener('input', async (event) => {
    const file = event.target.files[0];
    if (!file)
        return;

    image = await createImageBitmap(file);
    outputCanvas.width = image.width;
    outputCanvas.height = image.height;
    updateCanvas()
});

printButton.addEventListener('click', () => {
    window.print()
});

aTestInput.addEventListener('change', () => {
    aTestLabel.innerHTML = `Absolute minimum maximum radius (${aTestInput.value})`;
    updateCanvas()
})
bTestInput.addEventListener('change', () => {
    bTestLabel.innerHTML = `Base radius coefficient (${bTestInput.value})`;
    updateCanvas()
})
cTestInput.addEventListener('change', () => {
    cTestLabel.innerHTML = `Density influence (${cTestInput.value})`;
    updateCanvas()
})
dTestInput.addEventListener('change', () => {
    dTestLabel.innerHTML = `Minimum-to-maximum radius ratio (${dTestInput.value})`;
    updateCanvas()
})
eTestInput.addEventListener('change', () => {
    eTestLabel.innerHTML = `Absolute minimum spacing (${eTestInput.value})`;
    updateCanvas()
})
fTestInput.addEventListener('change', () => {
    fTestLabel.innerHTML = `Relative spacing (${fTestInput.value})`;
    updateCanvas()
})

export function getATest() { return Number(aTestInput.value) }
export function getBTest() { return Number(bTestInput.value) }
export function getCTest() { return Number(cTestInput.value) }
export function getDTest() { return Number(dTestInput.value) }
export function getETest() { return Number(eTestInput.value) }
export function getFTest() { return Number(fTestInput.value) }