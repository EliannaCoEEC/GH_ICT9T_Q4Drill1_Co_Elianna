// consumption classification
function compute_consumption() {
     let num1 = parseFloat(document.getElementById('num1').value);

    switch (true) {
        case (num1 >= 0 && num1 <= 100):
            window.alert('Lifeline Consumer : Discounted electricity rates');
            break;
        case (num1 >= 101 && num1 <= 200):
            window.alert('Low Consumption : Normal residential rate');
            break;
        case (num1 >= 201 && num1 <= 300):
            window.alert('Average Consumption : Typical electricity usage');
            break;
        case (num1 >= 301 && num1 <= 500):
            window.alert('High Consumption : Higher electricity usage');
            break;
        case (num1 > 500):
            window.alert('Very High Consumption : Heavy electricity users');
            break;
        default:
            document.getElementById('display').innerHTML = 'Please input a non-negative number.';
            break;
    }
}