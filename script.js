// ----- DOM References -----
const bmiForm = document.getElementById('bmiForm');
const weightInput = document.getElementById('weight');
const heightInput = document.getElementById('height');
const weightLabel = document.getElementById('weightLabel');
const heightLabel = document.getElementById('heightLabel');
const errorMsg = document.getElementById('errorMsg');
const resultBox = document.getElementById('resultBox');
const bmiNumber = document.getElementById('bmiNumber');
const bmiCategory = document.getElementById('bmiCategory');
const scalePointer = document.getElementById('scalePointer');
const resetBtn = document.getElementById('resetBtn');
const unitBtns = document.querySelectorAll('.unit-btn');
const adviceBtn = document.getElementById('adviceBtn');
const adviceBox = document.getElementById('adviceBox');

let currentUnit = 'metric'; // 'metric' or 'imperial'
let currentCategory = null;

// ----- Unit Toggle -----
unitBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    unitBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentUnit = btn.dataset.unit;

    if (currentUnit === 'metric') {
      weightLabel.textContent = 'Weight (kg)';
      heightLabel.textContent = 'Height (cm)';
      weightInput.placeholder = 'e.g. 65';
      heightInput.placeholder = 'e.g. 170';
    } else {
      weightLabel.textContent = 'Weight (lb)';
      heightLabel.textContent = 'Height (in)';
      weightInput.placeholder = 'e.g. 143';
      heightInput.placeholder = 'e.g. 67';
    }

    resetForm();
  });
});

// ----- Calculate BMI -----
function calculateBMI(e) {
  e.preventDefault();

  const weight = Number(weightInput.value);
  const height = Number(heightInput.value);

  // Validation
  if (weightInput.value === '' || heightInput.value === '') {
    errorMsg.textContent = 'Please fill in both fields.';
    resultBox.classList.remove('show');
    return;
  }

  if (weight <= 0 || height <= 0) {
    errorMsg.textContent = 'Weight and height must be greater than 0.';
    resultBox.classList.remove('show');
    return;
  }

  errorMsg.textContent = '';

  let bmi;

  if (currentUnit === 'metric') {
    // BMI = weight(kg) / height(m)^2
    const heightInMeters = height / 100;
    bmi = weight / (heightInMeters * heightInMeters);
  } else {
    // BMI = 703 * weight(lb) / height(in)^2
    bmi = (703 * weight) / (height * height);
  }

  displayResult(bmi);
}

// ----- Display Result + Category -----
function displayResult(bmi) {
  const rounded = bmi.toFixed(1);
  bmiNumber.textContent = rounded;

  let category, className;

  if (bmi < 18.5) {
    category = 'Underweight';
    className = 'underweight';
  } else if (bmi < 25) {
    category = 'Normal';
    className = 'normal';
  } else if (bmi < 30) {
    category = 'Overweight';
    className = 'overweight';
  } else {
    category = 'Obese';
    className = 'obese';
  }

  bmiCategory.textContent = category;
  bmiCategory.className = 'bmi-category ' + className;
  currentCategory = className;

  // Hide previous advice when a new BMI is calculated
  adviceBox.classList.remove('show');
  adviceBox.innerHTML = '';
  adviceBtn.textContent = '💡 Show Health Advice';

  // Move the pointer along the scale (clamped between 10 and 40 BMI range)
  const clampedBMI = Math.min(Math.max(bmi, 10), 40);
  const percent = ((clampedBMI - 10) / (40 - 10)) * 100;
  scalePointer.style.left = percent + '%';

  resultBox.classList.add('show');
}

// ----- Reset Form -----
function resetForm() {
  bmiForm.reset();
  errorMsg.textContent = '';
  resultBox.classList.remove('show');
  adviceBox.classList.remove('show');
  adviceBox.innerHTML = '';
  adviceBtn.textContent = '💡 Show Health Advice';
  currentCategory = null;
  weightInput.focus();
}

// ----- Health Advice Content -----
const healthAdvice = {
  underweight: {
    title: 'You are in the Underweight range',
    tips: [
      'Add more protein-rich and calorie-dense foods to your meals (nuts, dairy, lean meat).',
      'Eat frequent smaller meals throughout the day instead of 2-3 large ones.',
      'Include strength training to build muscle mass, not just body weight.',
      'Consult a doctor or dietitian if weight gain is difficult despite eating more.',
    ],
  },
  normal: {
    title: 'You are in the Normal range — great job!',
    tips: [
      'Maintain your current balance of diet and physical activity.',
      'Aim for at least 150 minutes of moderate exercise per week.',
      'Keep an eye on portion sizes and stay hydrated.',
      'Get regular health checkups even if you feel fine.',
    ],
  },
  overweight: {
    title: 'You are in the Overweight range',
    tips: [
      'Focus on a modest calorie deficit through balanced meals, not crash diets.',
      'Increase daily physical activity — walking, cycling, or swimming all help.',
      'Reduce intake of sugary drinks and processed/fried foods.',
      'Track your progress weekly rather than daily to avoid discouragement.',
    ],
  },
  obese: {
    title: 'You are in the Obese range',
    tips: [
      'Consider consulting a doctor or dietitian for a personalized health plan.',
      'Start with low-impact exercises like walking or swimming to protect joints.',
      'Focus on whole foods — vegetables, fruits, lean protein — over processed foods.',
      'Small, consistent changes matter more than drastic short-term diets.',
    ],
  },
};

// ----- Toggle Advice Box -----
function toggleAdvice() {
  if (!currentCategory) return;

  const isShown = adviceBox.classList.contains('show');

  if (isShown) {
    adviceBox.classList.remove('show');
    adviceBtn.textContent = '💡 Show Health Advice';
  } else {
    const data = healthAdvice[currentCategory];
    const tipsHtml = data.tips.map(tip => `<li>${tip}</li>`).join('');
    adviceBox.innerHTML = `<strong>${data.title}</strong><ul>${tipsHtml}</ul>`;
    adviceBox.classList.add('show');
    adviceBtn.textContent = '🔽 Hide Health Advice';
  }
}

// ----- Event Listeners -----
bmiForm.addEventListener('submit', calculateBMI);
resetBtn.addEventListener('click', resetForm);
adviceBtn.addEventListener('click', toggleAdvice);