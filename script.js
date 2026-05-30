// ===== STAR SIGN DATA =====
// Each sign has a name, symbol, date range, and lucky numbers
// The month property is which month MOSTLY belongs to that sign
// e.g. October is mostly Libra (Oct 1-22) so month = 9 (months count from 0)

const starSigns = [
    { name: 'Capricorn',    glyph: '♑', dates: 'Dec 22 – Jan 19', month: 11, luckyNums: [4, 8, 13, 22] },
    { name: 'Aquarius',     glyph: '♒', dates: 'Jan 20 – Feb 18', month: 0,  luckyNums: [4, 7, 11, 22] },
    { name: 'Pisces',       glyph: '♓', dates: 'Feb 19 – Mar 20', month: 1,  luckyNums: [3, 7, 12, 16] },
    { name: 'Aries',        glyph: '♈', dates: 'Mar 21 – Apr 19', month: 2,  luckyNums: [1, 9, 19, 21] },
    { name: 'Taurus',       glyph: '♉', dates: 'Apr 20 – May 20', month: 3,  luckyNums: [2, 6, 15, 24] },
    { name: 'Gemini',       glyph: '♊', dates: 'May 21 – Jun 20', month: 4,  luckyNums: [3, 5, 7,  14] },
    { name: 'Cancer',       glyph: '♋', dates: 'Jun 21 – Jul 22', month: 5,  luckyNums: [2, 7, 11, 16] },
    { name: 'Leo',          glyph: '♌', dates: 'Jul 23 – Aug 22', month: 6,  luckyNums: [1, 4, 10, 19] },
    { name: 'Virgo',        glyph: '♍', dates: 'Aug 23 – Sep 22', month: 7,  luckyNums: [5, 6, 14, 27] },
    { name: 'Libra',   glyph: '♎', dates: 'Sep 23 – Oct 22', month: 9,  luckyNums: [6, 9, 15, 24] },
    { name: 'Scorpio', glyph: '♏', dates: 'Oct 23 – Nov 21', month: 10, luckyNums: [8, 11, 18, 22] },
    { name: 'Sagittarius', glyph: '♐', dates: 'Nov 22 – Dec 21', month: 11, luckyNums: [3, 9, 12, 21] },
  ]

  // ===== FORTUNES =====
// Each sign has 4 different fortunes
// JavaScript will pick one randomly each time the button is clicked

const fortunes = {
    Capricorn: [
      "The mountain you are climbing was always meant for someone exactly like you. Keep ascending.",
      "Legacy is built not in grand moments but in the steady choices no one witnesses. Yours endure.",
      "The effort others question is the very thing that will define your most remarkable chapter.",
      "Your discipline is a form of self love. The rewards have already been set aside in your name."
    ],
    Aquarius: [
      "The future you imagine is not fantasy — it is a blueprint the stars have already endorsed.",
      "Your uniqueness is not a quirk to manage. It is a torch to carry into rooms waiting for light.",
      "A community of kindred spirits is drawing closer. You will recognise them by how they see you.",
      "The revolution begins in small acts of genuine humanity. You are already changing things."
    ],
    Pisces: [
      "The dream you dismissed was actually a message. Return to it with softer eyes.",
      "Your intuition has been whispering correctly all along. The time to trust it has arrived.",
      "Art, love, and magic are not separate things for you — they are one vast shimmering current.",
      "Compassion is your superpower. Someone in your world tonight is saved by your kindness."
    ],
    Aries: [
      "A bold leap awaits you — the universe has already cleared the path. Trust the fire within.",
      "Courage is your birthright. The stars are urging you to begin what you have been postponing.",
      "An unexpected encounter will ignite a spark that changes your direction beautifully.",
      "Your passion is your compass. Follow it without apology into uncharted territory."
    ],
    Taurus: [
      "Patience bears the sweetest fruit. Something you have been nurturing quietly is about to bloom.",
      "The earth beneath your feet is solid — your foundation is stronger than you believe.",
      "A moment of stillness will reveal the answer you have been searching for through all the noise.",
      "Abundance flows toward those who appreciate what they already hold. Count your stars tonight."
    ],
    Gemini: [
      "Two paths shimmer before you — both lead somewhere extraordinary. The choice is the journey.",
      "Your curiosity is a lantern lighting up rooms others fear to enter. Keep exploring.",
      "A conversation with a stranger holds more wisdom than a library. Listen with your whole self.",
      "Your mind is a constellation — brilliant, scattered, and breathtaking all at once."
    ],
    Cancer: [
      "Home is wherever you carry your heart. A place of warmth and belonging is closer than you think.",
      "The tides of feeling are powerful guides. What moves you deeply is pointing you true north.",
      "Old wounds are quietly healing beneath the moonlight. You are more whole than yesterday.",
      "Someone watching from a distance is about to let you know how much you matter."
    ],
    Leo: [
      "The stage is set and the spotlight is yours — not to perform, but to simply be yourself fully.",
      "Your generosity creates ripples you will not see for years. The universe has kept a record.",
      "A creative vision that feels impossible is already taking shape in ways invisible to you.",
      "Royalty is a state of mind. Carry yourself today as though the stars bow to your presence."
    ],
    Virgo: [
      "Every small detail you tend to is part of a magnificent pattern finally coming into view.",
      "The work you do in silence is being noticed. Recognition arrives on its own schedule.",
      "Your greatest strength lies in the careful attention you give to what others overlook.",
      "Release the need for perfection and watch beauty flood into the spaces you leave open."
    ],
    Libra: [
      "The balance you seek exists within you first. The outer world will rearrange once you find it.",
      "Justice and beauty are not opposites — you were born knowing how to hold them both at once.",
      "A relationship entering your life carries the quality of harmony you have long deserved.",
      "Your sense of fairness is your greatest gift. Let it guide a decision you have been weighing."
    ],
    Scorpio: [
      "What lies beneath the surface is your true power. You know things others take lifetimes to learn.",
      "Transformation is not loss — it is the universe trusting you with a more extraordinary form.",
      "The depth of your feeling is not a burden. It is the compass by which great lives are navigated.",
      "Something hidden is about to surface and reveal exactly the truth your soul has been seeking."
    ],
    Sagittarius: [
      "The horizon is calling with the kind of promise that only the bold are allowed to hear.",
      "Philosophy and adventure are the same journey — you have always known this instinctively.",
      "A truth you have been carrying will finally find the words it needs. Speak it without fear.",
      "The universe is an open book and you were born with the gift to read every page of it."
    ]
  }
  
  // ===== MONTH BUTTONS =====
  // This builds the 12 month buttons dynamically instead of writing them manually in HTML
  
  const monthNames = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  
  // Finds the div in HTML where the buttons will live
  const monthsGrid = document.getElementById('monthsGrid')
  
  // Keep track of which month the user picked
  let selectedMonth = null
  
  // Loops through all 12 months and create a button for each one
  monthNames.forEach(function(monthName, index) {
  
    // Create a brand new button element
    const btn = document.createElement('button')
  
    // Give it the month-btn class so my CSS styles it
    btn.className = 'month-btn'
  
    // Set the text on the button e.g. "Jan", "Feb"
    btn.textContent = monthName
  
    // This is What happens when this button is clicked
    btn.addEventListener('click', function() {
  
      // Remove 'selected' from ALL buttons first
      document.querySelectorAll('.month-btn').forEach(function(b) {
        b.classList.remove('selected')
      })
  
      // Add 'selected' only to the one just clicked
      btn.classList.add('selected')
  
      // Remember which month was picked (the index e.g. Oct = 9)
      selectedMonth = index
  
      // Check if the generate button should be enabled
      checkIfReady()
    })
  
    // Drop the button into the grid on the page
    monthsGrid.appendChild(btn)
  })
  
  // ===== CHECK IF READY =====
  // The generate button only activates when BOTH name and month are filled
  
  function checkIfReady() {
    const name = document.getElementById('nameInput').value.trim()
    const btn = document.getElementById('generateBtn')
  
    // .trim() removes empty spaces so just hitting spacebar doesn't count
    if (name.length > 0 && selectedMonth !== null) {
      btn.disabled = false
    } else {
      btn.disabled = true
    }
  }
  
  // Run checkIfReady every time the user types in the name input
  document.getElementById('nameInput').addEventListener('input', checkIfReady)

  // ===== FIND THE BUTTON AND RESULT ELEMENTS =====
const generateBtn = document.getElementById('generateBtn')
const fortuneResult = document.getElementById('fortuneResult')

// ===== WHAT HAPPENS WHEN THE BUTTON IS CLICKED =====
generateBtn.addEventListener('click', function() {

  // Get the name the user typed, .trim() removes accidental spaces
  const name = document.getElementById('nameInput').value.trim()

  // Find the correct star sign using the selected month
  // .find() searches through the array until it finds a match
  const sign = starSigns.find(function(s) {
    return s.month === selectedMonth
  })

  // Get the list of fortunes for that sign
  const signFortunes = fortunes[sign.name]

  // Pick a random fortune from the list
  // Math.random() gives a decimal between 0 and 1
  // Multiplying by the array length then flooring it gives a random index
  const randomIndex = Math.floor(Math.random() * signFortunes.length)
  const chosenFortune = signFortunes[randomIndex]

  // Pick a random lucky number from that sign's list
  const randomNumIndex = Math.floor(Math.random() * sign.luckyNums.length)
  const luckyNum = sign.luckyNums[randomNumIndex]

  // ===== FILL IN THE RESULT CARD =====
  // Find each element by its id and update its text

  document.getElementById('greeting').textContent = 'The cosmos speaks to you, ' + name
  document.getElementById('signGlyph').textContent = sign.glyph
  document.getElementById('signName').textContent = sign.name + ' · ' + sign.dates
  document.getElementById('fortuneText').textContent = chosenFortune
  document.getElementById('luckyNumber').textContent = '✦ Lucky number: ' + luckyNum + ' ✦'

  // ===== SHOW THE RESULT CARD =====
  // Remember it has display:none in HTML — we change that here
  fortuneResult.style.display = 'block'

  // Smooth scroll down so the user sees the result
  fortuneResult.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
})

// ===== DRAW THE STARS =====
// This draws animated stars on the canvas element in your HTML

const canvas = document.getElementById('starsCanvas')
const ctx = canvas.getContext('2d')

// Make the canvas the full size of the screen
canvas.width = window.innerWidth
canvas.height = window.innerHeight

// Create 150 stars with random positions, sizes and speeds
const stars = []

for (let i = 0; i < 150; i++) {
  stars.push({
    x: Math.random() * canvas.width,       // random horizontal position
    y: Math.random() * canvas.height,      // random vertical position
    radius: Math.random() * 1.5 + 0.3,    // random size between 0.3 and 1.8
    opacity: Math.random() * 0.7 + 0.2,   // random brightness
    speed: Math.random() * 0.02 + 0.005   // how fast it twinkles
  })
}

// This function draws and animates the stars on repeat
function animateStars() {

  // Clear the canvas completely each frame
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // Draw each star
  stars.forEach(function(star) {

    // Make the opacity pulse up and down using Math.sin
    // Math.sin creates a smooth wave between -1 and 1
    star.opacity += star.speed
    if (star.opacity > 0.9 || star.opacity < 0.1) {
      star.speed = -star.speed  // reverse direction when too bright or too dim
    }

    ctx.beginPath()
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2)
    ctx.fillStyle = 'rgba(255, 255, 255, ' + star.opacity + ')'
    ctx.fill()
  })

  // requestAnimationFrame tells the browser to run this again next frame
  // This is what creates the continuous animation loop
  requestAnimationFrame(animateStars)
}

// Kick off the animation
animateStars()