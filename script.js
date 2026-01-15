function calculate() {
  const w = parseFloat(document.getElementById('weight').value);
  const h = parseFloat(document.getElementById('height').value) / 100;
  const age = parseInt(document.getElementById('age').value);
  const gender = document.getElementById('gender').value;
  const act = parseFloat(document.getElementById('activity').value);

  if (!w || !h || !age || !gender || !act) {
    alert("Please fill in all fields 😊");
    return;
  }

  // BMI
  const bmi = (w / (h * h)).toFixed(1);
  let category = "";
  if (bmi < 18.5) category = "Underweight";
  else if (bmi < 25) category = "Healthy weight 🎉";
  else if (bmi < 30) category = "Overweight";
  else category = "Obese";

  // BMR (Mifflin-St Jeor)
  const bmr = gender === "male"
    ? 10 * w + 6.25 * (h*100) - 5 * age + 5
    : 10 * w + 6.25 * (h*100) - 5 * age - 161;

  const calories = Math.round(bmr * act);

  // Personalized suggestions
  const tips = [
    "Fill half your plate with colorful veggies!",
    "Drink a glass of water before every meal.",
    "Swap soda for sparkling water with lemon.",
    "Add protein to every meal to stay full longer.",
    "Take a 10-minute walk after dinner."
  ];
  const tip = tips[Math.floor(Math.random() * tips.length)];

  let workout = "";
  if (bmi < 18.5) workout = "Build muscle: 3×/week bodyweight squats, push-ups & planks + daily walks";
  else if (bmi < 25) workout = "Stay strong: 30-min brisk walks + full-body workout 3–4×/week";
  else workout = "Start gentle: 30-min walking or swimming daily + light strength exercises";

  document.getElementById('output').innerHTML = `
    <strong>Your BMI:</strong> ${bmi} → ${category}<br><br>
    <strong>Daily calories to maintain/lose safely:</strong> ${calories} kcal<br><br>
    <strong>Beginner workout:</strong> ${workout}<br><br>
    <strong>Today’s tip:</strong> ${tip}<br><br>
    Keep going — you’re doing amazing! ❤️
  `;

  document.getElementById('result').classList.remove('hidden');
}

function resetForm() {
  document.getElementById('result').classList.add('hidden');
  document.querySelectorAll('input, select').forEach(el => el.value = '');
}