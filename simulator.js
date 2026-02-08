function chooseCareer(career) {
  let question = document.getElementById("question");
  let choices = document.getElementById("choices");

  switch(career) {

    case "Astronaut":
      question.innerHTML = "🚀 You chose Astronaut! What will you study first?";
      choices.innerHTML = `
        <button onclick="finalResult('Astronaut', 'Physics & Flight Training')">Physics & Flight Training</button>
        <button onclick="finalResult('Astronaut', 'Engineering & Space Science')">Engineering & Space Science</button>
      `;
      break;

    case "Aerospace Engineer":
      question.innerHTML = "🛠️ Aerospace Engineer! What will you focus on?";
      choices.innerHTML = `
        <button onclick="finalResult('Aerospace Engineer', 'Rocket Design')">Rocket Design</button>
        <button onclick="finalResult('Aerospace Engineer', 'Satellite Systems')">Satellite Systems</button>
      `;
      break;

    case "Astrobiologist":
      question.innerHTML = "🧬 Astrobiologist! Which world will you research life on?";
      choices.innerHTML = `
        <button onclick="finalResult('Astrobiologist', 'Mars')">Mars</button>
        <button onclick="finalResult('Astrobiologist', 'Europa Moon')">Europa Moon</button>
      `;
      break;

    case "Robotics Engineer":
      question.innerHTML = "🤖 Robotics Engineer! What will your project be?";
      choices.innerHTML = `
        <button onclick="finalResult('Robotics Engineer', 'Space Rovers')">Space Rovers</button>
        <button onclick="finalResult('Robotics Engineer', 'Satellite Robotics')">Satellite Robotics</button>
      `;
      break;

    case "Planetary Scientist":
      question.innerHTML = "🌍 Planetary Scientist! Focus on which planet?";
      choices.innerHTML = `
        <button onclick="finalResult('Planetary Scientist', 'Mars')">Mars</button>
        <button onclick="finalResult('Planetary Scientist', 'Venus')">Venus</button>
      `;
      break;

    case "Astrophysicist":
      question.innerHTML = "🌌 Astrophysicist! What is your specialization?";
      choices.innerHTML = `
        <button onclick="finalResult('Astrophysicist', 'Exoplanets')">Exoplanets</button>
        <button onclick="finalResult('Astrophysicist', 'Black Holes')">Black Holes</button>
      `;
      break;

    case "Satellite Engineer":
      question.innerHTML = "🛰️ Satellite Engineer! What is your main focus?";
      choices.innerHTML = `
        <button onclick="finalResult('Satellite Engineer', 'Communication Satellites')">Communication Satellites</button>
        <button onclick="finalResult('Satellite Engineer', 'Earth Observation')">Earth Observation</button>
      `;
      break;

    case "Bioengineer":
      question.innerHTML = "🧪 Bioengineer! What will you develop?";
      choices.innerHTML = `
        <button onclick="finalResult('Bioengineer', 'Life Support Systems')">Life Support Systems</button>
        <button onclick="finalResult('Bioengineer', 'Space Nutrition')">Space Nutrition</button>
      `;
      break;
  }
}

function finalResult(career, choice) {
  let question = document.getElementById("question");
  let choices = document.getElementById("choices");

  question.innerHTML = `🌟 Your Space Future`;
  choices.innerHTML = `
    <p>You became a <b>${career}</b> specializing in <b>${choice}</b>.</p>
    <p>🚀 You work on missions and projects that reflect your decisions.</p>
    <p>💡 Suggested next steps:</p>
    <ul>
      <li>Take related courses in high school or university</li>
      <li>Apply for internships or workshops in your field</li>
      <li>Participate in STEM competitions and mentorship programs</li>
    </ul>
    <button onclick="location.reload()">Play Again</button>
  `;
}
