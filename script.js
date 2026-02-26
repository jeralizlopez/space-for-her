function showQuestionnaire() {
  let q = document.getElementById("questionnaire");
  q.classList.remove("hidden");
  q.classList.add("show");
  q.scrollIntoView({ behavior: "smooth" });
}

// Likert-style Questions
const questions = [
  { text: "I enjoy learning how rockets and spacecraft work", type: "engineering" },
  { text: "I like solving puzzles and logical problems", type: "engineering" },
  { text: "I find space and planets fascinating", type: "astrophysics" },
  { text: "I like science documentaries or space videos", type: "astrophysics" },
  { text: "I like using computers and technology", type: "software" },
  { text: "I would like to learn coding or AI", type: "software" },
  { text: "I like building or creating things with my hands", type: "robotics" },
  { text: "I enjoy robots, drones, or machines", type: "robotics" },
  { text: "I like biology or how living organisms work", type: "bio" },
  { text: "I am curious if life exists on other planets", type: "bio" },
  { text: "I like looking at Earth from space pictures", type: "satellite" },
  { text: "I care about climate change and Earth science", type: "satellite" },
  { text: "I imagine myself working at NASA or a space company", type: "astronaut" },
  { text: "I would love to experience space travel", type: "astronaut" },
  { text: "I can solve problems and work well under pressure", type: "astronaut"},
  { text: "I like math or physics (even if it’s challenging)", type: "engineering" },
  { text: "I like video games or simulations", type: "software" },
  { text: "I like science experiments", type: "bio" },
  { text: "I like designing or drawing futuristic technology", type: "engineering" },
  { text: "I want to help humanity explore space", type: "astronaut" },
  { text: "I like watching space launches or NASA videos", type: "astronaut" },
  { text: "I enjoy science fiction movies or books", type: "astrophysics" },
  { text: "I like designing or imagining futuristic technology", type: "engineering" },
  { text: "I like solving real-world problems with technology", type: "software" },
  { text: "I care about helping humanity through science", type: "bio" },
  { text: "I am curious about Earth from space (maps, climate, oceans)", type: "satellite" },
  { text: "I like teamwork and working with others", type: "astronaut" },
  { text: "I want to invent something that goes to space", type: "engineering" }
];
// New space-related career questions
questions.push(
  { text: "I am interested in human health and how it adapts to space.", type: "health" },
  { text: "I enjoy biology and studying life in extreme environments.", type: "health" },
  { text: "I like planning complex missions or projects.", type: "operations" },
  { text: "I enjoy problem-solving under pressure.", type: "operations" },
  { text: "I like explaining science to others or creating educational content.", type: "communication" },
  { text: "I enjoy writing or documenting research and findings.", type: "communication" }
);

// Generate Questions HTML
let html = "";
questions.forEach((q, i) => {
  html += `
  <div class="question">
    <p>${i+1}. ${q.text}</p>
    <label><input type="radio" name="q${i}" value="2"> Strongly Agree</label><br>
    <label><input type="radio" name="q${i}" value="1"> Agree</label><br>
    <label><input type="radio" name="q${i}" value="0"> Neutral</label><br>
    <label><input type="radio" name="q${i}" value="-1"> Disagree</label><br>
    <label><input type="radio" name="q${i}" value="-2"> Strongly Disagree</label>
  </div>
  `;
});
document.getElementById("questions").innerHTML = html;

// Analyze Results
function analyzeResults() {
  let scores = {
    astronaut: 0,
    engineering: 0,
    robotics: 0,
    software: 0,
    astrophysics: 0,
    bio: 0,
    satellite: 0
  };
  function showResults() {
  let careers = [];
  questions.forEach(q => {
    if(q.answer === "yes") {
      if(q.type === "engineering") {
        careers.push("Aerospace Engineer");
        careers.push("Robotics Engineer");
        careers.push("Software Engineer");
      }
      if(q.type === "science") {
        careers.push("Astrophysicist");
        careers.push("Planetary Scientist");
        careers.push("Space Chemist");
      }
      if(q.type === "health") {
        careers.push("Space Medicine Specialist");
        careers.push("Astrobiologist");
        careers.push("Life Sciences Researcher");
      }
      if(q.type === "earth") {
        careers.push("Earth Observation Scientist");
        careers.push("Environmental Scientist");
        careers.push("Remote Sensing Specialist");
      }
      if(q.type === "operations") {
        careers.push("Mission Planner");
        careers.push("Flight Controller");
        careers.push("Systems Engineer");
      }
      if(q.type === "communication") {
        careers.push("Science Communicator");
        careers.push("Technical Writer");
        careers.push("STEM Outreach Specialist");
      }
    }
  });

  // Mostrar resultados en pantalla
  let resultsDiv = document.getElementById("results");
  resultsDiv.innerHTML = "Based on your answers, you could explore these careers:<br>" + [...new Set(careers)].join(", ");
}

  let answersArray = [];

  questions.forEach((q, i) => {
    let val = document.querySelector(`input[name="q${i}"]:checked`)?.value || 0;
    answersArray.push(val);
    scores[q.type] += parseInt(val);
  });

  // Find top career
  let topCareer = Object.entries(scores).sort((a,b) => b[1]-a[1])[0][0];

  let careerData = {
    astronaut: {
      name: "Astronaut / Mission Specialist",
      desc: "You show strong interest in exploration, teamwork, and space missions.",
      study: "Physics, Engineering, Biology, Psychology",
      rec: ["Join science clubs", "Practice leadership", "Apply to space camps","https://www.nasa.gov/learning-resources/internship-programs/"]
    },
    engineering: {
      name: "Aerospace Engineering",
      desc: "You like designing systems, solving problems, and building technology.",
      study: "Math, Physics, Mechanical/Aerospace Engineering",
      rec: ["Learn CAD design", "Join robotics teams", "Build engineering projects","https://www.nasa.gov/learning-resources/internship-programs/"]
    },
    robotics: {
      name: "Space Robotics Engineer",
      desc: "You enjoy building, machines, and futuristic technology.",
      study: "Engineering, Robotics, Computer Science",
      rec: ["Learn robotics kits", "Code robots", "Join robotics competitions"]
    },
    software: {
      name: "Space Software & AI Engineer",
      desc: "You like technology, simulations, and coding.",
      study: "Computer Science, AI, Data Science",
      rec: ["Learn Python", "Build apps", "Explore AI projects"]
    },
    astrophysics: {
      name: "Astrophysicist / Astronomer",
      desc: "You are fascinated by stars, galaxies, and the universe.",
      study: "Physics, Astronomy, Mathematics",
      rec: ["Watch space lectures", "Join astronomy clubs", "Use telescopes","https://www.nasa.gov/learning-resources/internship-programs/"]
    },
    bio: {
      name: "Astrobiology / Bioengineering Scientist",
      desc: "You are curious about life and biology in space.",
      study: "Biology, Chemistry, Biomedical Engineering",
      rec: ["Do science experiments", "Join biology clubs", "Research space biology"]
    },
    satellite: {
      name: "Satellite & Earth Observation Scientist",
      desc: "You care about Earth, climate, and satellite technology.",
      study: "Earth Science, Physics, Engineering",
      rec: ["Analyze satellite images", "Study climate science", "Learn GIS tools","https://www.nasa.gov/learning-resources/internship-programs/"]
    }
  };

  let c = careerData[topCareer];

  let resultHTML = `
    <h3>🌟 Your Best Space Career Match</h3>
    <h1 style="color:#7df9ff;">${c.name}</h1>
    <p>${c.desc}</p>

    <h3>📚 What You Should Study</h3>
    <p>${c.study}</p>

    <h3>🚀 Next Steps</h3>
    <ul>
      ${c.rec.map(r => `<li>${r}</li>`).join("")}
    </ul>
  `;

  let r = document.getElementById("results");
  r.classList.remove("hidden");
  r.classList.add("show");
  document.getElementById("resultContent").innerHTML = resultHTML;
  r.scrollIntoView({ behavior: "smooth" });
}