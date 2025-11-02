
const clickBtn = document.getElementById('clickBtn');

clickBtn.addEventListener('click', () => {

    // function convert() {
        let inputNum = document.getElementById('inputNum').value;
        inputNum = parseFloat(inputNum);

    function decimalToBinary(number) {

        if (number === 0) {
            return '0';
        }

        let binary = '';

        while (number > 0) {
            binary = (number % 2).toString() + binary;

            number = Math.floor(number / 2)
        }
        return binary;
    }

    let binaryResult = decimalToBinary(inputNum);
    let resultOutput = document.getElementById('resultOutput');
    resultOutput.textContent = binaryResult;

    console.log(inputNum);
// }
})

