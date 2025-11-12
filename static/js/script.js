// Theme management
let currentTheme = document.documentElement.getAttribute("data-theme") || "light"

function toggleTheme() {
  const newTheme = currentTheme === "light" ? "dark" : "light"
  setTheme(newTheme)
}

function setTheme(theme) {
  currentTheme = theme
  document.documentElement.setAttribute("data-theme", theme)
  document.querySelector(".app-container").setAttribute("data-theme", theme)

  // Update theme icon
  const themeIcon = document.getElementById("theme-icon")
  if (themeIcon) {
    themeIcon.className = theme === "light" ? "fas fa-moon" : "fas fa-sun"
  }

  // Save theme preference to server
  fetch("/update_theme", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ theme: theme }),
  }).catch((error) => console.error("Error saving theme:", error))
}

// Initialize theme on page load
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = document.documentElement.getAttribute("data-theme") || "light"
  setTheme(savedTheme)
})

// Mobile menu toggle
function toggleMobileMenu() {
  const mobileNav = document.getElementById("mobileNav")
  mobileNav.classList.toggle("active")
}

// User menu toggle
function toggleUserMenu() {
  const dropdown = document.getElementById("userDropdown")
  dropdown.classList.toggle("active")
}

// Close dropdowns when clicking outside
document.addEventListener("click", (event) => {
  const userMenu = document.querySelector(".user-menu")
  const mobileToggle = document.querySelector(".mobile-menu-toggle")
  const mobileNav = document.getElementById("mobileNav")

  if (userMenu && !userMenu.contains(event.target)) {
    document.getElementById("userDropdown").classList.remove("active")
  }

  if (mobileNav && !mobileToggle.contains(event.target) && !mobileNav.contains(event.target)) {
    mobileNav.classList.remove("active")
  }
})

// Task modal functions
function showAddTaskModal() {
  document.getElementById("addTaskModal").style.display = "flex"
}

function hideAddTaskModal() {
  document.getElementById("addTaskModal").style.display = "none"
}

// Mood modal functions
function showMoodModal() {
  document.getElementById("moodModal").style.display = "flex"
}

function hideMoodModal() {
  document.getElementById("moodModal").style.display = "none"
}

// Emergency modal functions
function showEmergencyModal() {
  document.getElementById("emergencyModal").style.display = "flex"
}

function hideEmergencyModal() {
  document.getElementById("emergencyModal").style.display = "none"
}

// Notification system
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotifications = document.querySelectorAll(".notification")
  existingNotifications.forEach((notification) => notification.remove())

  // Create notification element
  const notification = document.createElement("div")
  notification.className = `notification notification-${type}`
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === "success" ? "fa-check-circle" : type === "error" ? "fa-exclamation-circle" : "fa-info-circle"}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `

  // Add to page
  document.body.appendChild(notification)

  // Auto remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.remove()
    }
  }, 5000)
}

// Meditation timer
let meditationTimer = null
let meditationTime = 0

function startMeditation(duration) {
  meditationTime = duration * 60 // Convert to seconds
  updateMeditationDisplay()

  meditationTimer = setInterval(() => {
    meditationTime--
    updateMeditationDisplay()

    if (meditationTime <= 0) {
      endMeditation()
    }
  }, 1000)

  // Update UI
  const controls = document.querySelector(".meditation-controls")
  if (controls) {
    controls.innerHTML = `
            <button class="btn btn-secondary" onclick="pauseMeditation()">
                <i class="fas fa-pause"></i>
                Pause
            </button>
            <button class="btn btn-danger" onclick="stopMeditation()">
                <i class="fas fa-stop"></i>
                Stop
            </button>
        `
  }
}

function pauseMeditation() {
  if (meditationTimer) {
    clearInterval(meditationTimer)
    meditationTimer = null

    const controls = document.querySelector(".meditation-controls")
    if (controls) {
      controls.innerHTML = `
                <button class="btn btn-primary" onclick="resumeMeditation()">
                    <i class="fas fa-play"></i>
                    Resume
                </button>
                <button class="btn btn-danger" onclick="stopMeditation()">
                    <i class="fas fa-stop"></i>
                    Stop
                </button>
            `
    }
  }
}

function resumeMeditation() {
  meditationTimer = setInterval(() => {
    meditationTime--
    updateMeditationDisplay()

    if (meditationTime <= 0) {
      endMeditation()
    }
  }, 1000)

  const controls = document.querySelector(".meditation-controls")
  if (controls) {
    controls.innerHTML = `
            <button class="btn btn-secondary" onclick="pauseMeditation()">
                <i class="fas fa-pause"></i>
                Pause
            </button>
            <button class="btn btn-danger" onclick="stopMeditation()">
                <i class="fas fa-stop"></i>
                Stop
            </button>
        `
  }
}

function stopMeditation() {
  if (meditationTimer) {
    clearInterval(meditationTimer)
    meditationTimer = null
  }
  resetMeditationUI()
}

function endMeditation() {
  if (meditationTimer) {
    clearInterval(meditationTimer)
    meditationTimer = null
  }
  showNotification("Meditation session completed! Well done! 🧘‍♀️", "success")
  resetMeditationUI()
}

function updateMeditationDisplay() {
  const minutes = Math.floor(meditationTime / 60)
  const seconds = meditationTime % 60
  const display = document.querySelector(".meditation-timer")
  if (display) {
    display.textContent = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`
  }
}

function resetMeditationUI() {
  const display = document.querySelector(".meditation-timer")
  if (display) {
    display.textContent = "00:00"
  }

  const controls = document.querySelector(".meditation-controls")
  if (controls) {
    controls.innerHTML = `
            <button class="btn btn-primary" onclick="startMeditation(5)">
                <i class="fas fa-play"></i>
                5 Minutes
            </button>
            <button class="btn btn-primary" onclick="startMeditation(10)">
                <i class="fas fa-play"></i>
                10 Minutes
            </button>
            <button class="btn btn-primary" onclick="startMeditation(15)">
                <i class="fas fa-play"></i>
                15 Minutes
            </button>
        `
  }
}

// Breathing exercise
function startBreathingExercise() {
  const breathingGuide = document.querySelector(".breathing-guide")
  const breathingText = document.querySelector(".breathing-text")
  const breathingCircle = document.querySelector(".breathing-circle")

  if (!breathingGuide || !breathingText || !breathingCircle) return

  let phase = "inhale"
  let count = 4

  const breathingCycle = setInterval(() => {
    if (phase === "inhale") {
      breathingText.textContent = `Breathe In... ${count}`
      breathingCircle.style.transform = "scale(1.5)"
      count--

      if (count < 0) {
        phase = "hold"
        count = 7
      }
    } else if (phase === "hold") {
      breathingText.textContent = `Hold... ${count}`
      count--

      if (count < 0) {
        phase = "exhale"
        count = 8
      }
    } else if (phase === "exhale") {
      breathingText.textContent = `Breathe Out... ${count}`
      breathingCircle.style.transform = "scale(1)"
      count--

      if (count < 0) {
        phase = "inhale"
        count = 4
      }
    }
  }, 1000)

  // Store the interval so it can be stopped
  window.currentBreathingExercise = breathingCycle

  // Auto-stop after 2 minutes
  setTimeout(() => {
    clearInterval(breathingCycle)
    breathingText.textContent = "Breathing exercise complete!"
    breathingCircle.style.transform = "scale(1)"
    showNotification("Breathing exercise completed! Feel more relaxed? 🌬️", "success")
  }, 120000)
}

function stopBreathingExercise() {
  if (window.currentBreathingExercise) {
    clearInterval(window.currentBreathingExercise)

    const breathingText = document.querySelector(".breathing-text")
    const breathingCircle = document.querySelector(".breathing-circle")

    if (breathingText) breathingText.textContent = "Click to Start"
    if (breathingCircle) breathingCircle.style.transform = "scale(1)"
  }
}

// Grounding exercise
let currentGroundingStep = 1

function nextGroundingStep() {
  const currentStep = document.getElementById(`step${currentGroundingStep}`)
  currentStep.classList.remove("active")

  currentGroundingStep++
  if (currentGroundingStep <= 5) {
    const nextStep = document.getElementById(`step${currentGroundingStep}`)
    nextStep.classList.add("active")
  }
}

function resetGrounding() {
  for (let i = 1; i <= 5; i++) {
    const step = document.getElementById(`step${i}`)
    step.classList.remove("active")
  }

  currentGroundingStep = 1
  document.getElementById("step1").classList.add("active")
}

// Affirmations
const affirmations = [
  "I am worthy of love and respect.",
  "I choose peace over worry.",
  "I am stronger than my challenges.",
  "I trust in my ability to overcome difficulties.",
  "I am grateful for this moment.",
  "I deserve happiness and joy.",
  "I am capable of amazing things.",
  "I choose to focus on what I can control.",
  "I am enough, just as I am.",
  "I embrace change as an opportunity to grow.",
]

function showAffirmation() {
  const affirmationText = document.getElementById("affirmationText")
  const randomIndex = Math.floor(Math.random() * affirmations.length)
  affirmationText.textContent = affirmations[randomIndex]
}

// Library content filtering
function showCategory(category) {
  const cards = document.querySelectorAll(".content-card")
  const buttons = document.querySelectorAll(".category-btn")

  // Update active button
  buttons.forEach((btn) => btn.classList.remove("active"))
  event.target.classList.add("active")

  // Show/hide cards
  cards.forEach((card) => {
    if (category === "all" || card.dataset.category === category) {
      card.style.display = "flex"
    } else {
      card.style.display = "none"
    }
  })
}

// Close modals when clicking outside
document.addEventListener("click", (event) => {
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => {
    if (event.target === modal) {
      modal.style.display = "none"
    }
  })
})

// Mood chart (simple implementation)
function createMoodChart() {
  const canvas = document.getElementById("moodChart")
  if (!canvas) return

  const ctx = canvas.getContext("2d")
  const width = canvas.width
  const height = canvas.height

  // Clear canvas
  ctx.clearRect(0, 0, width, height)

  // Sample mood data (in a real app, this would come from the server)
  const moodData = [6, 7, 5, 8, 6, 7, 8]
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

  // Draw axes
  ctx.strokeStyle = currentTheme === "dark" ? "#334155" : "#e5e7eb"
  ctx.lineWidth = 1

  // Y-axis
  ctx.beginPath()
  ctx.moveTo(40, 20)
  ctx.lineTo(40, height - 40)
  ctx.stroke()

  // X-axis
  ctx.beginPath()
  ctx.moveTo(40, height - 40)
  ctx.lineTo(width - 20, height - 40)
  ctx.stroke()

  // Draw mood line
  ctx.strokeStyle = "#10b981"
  ctx.lineWidth = 3
  ctx.beginPath()

  const stepX = (width - 60) / (moodData.length - 1)
  const stepY = (height - 60) / 10

  moodData.forEach((mood, index) => {
    const x = 40 + index * stepX
    const y = height - 40 - mood * stepY

    if (index === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }

    // Draw points
    ctx.fillStyle = "#10b981"
    ctx.beginPath()
    ctx.arc(x, y, 4, 0, 2 * Math.PI)
    ctx.fill()
  })

  ctx.stroke()

  // Draw labels
  ctx.fillStyle = currentTheme === "dark" ? "#94a3b8" : "#6b7280"
  ctx.font = "12px Inter"
  ctx.textAlign = "center"

  days.forEach((day, index) => {
    const x = 40 + index * stepX
    ctx.fillText(day, x, height - 20)
  })
}

// AI Task Generation
async function generateAITasks() {
  const loadingModal = document.getElementById("aiLoadingModal")
  if (loadingModal) {
    loadingModal.style.display = "flex"
  }

  try {
    const response = await fetch("/generate_ai_tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()

    if (data.success) {
      showNotification(data.message, "success")

      // Update AI tasks container if on dashboard
      const aiTasksContainer = document.getElementById("aiTasksContainer")
      if (aiTasksContainer) {
        updateAITasksDisplay(data.tasks)
      }

      // Refresh page if on tasks page
      if (window.location.pathname === "/tasks") {
        setTimeout(() => {
          window.location.reload()
        }, 1500)
      }
    } else {
      showNotification(data.error || "Failed to generate tasks", "error")
    }
  } catch (error) {
    console.error("Error generating AI tasks:", error)
    showNotification("Failed to generate tasks. Please try again.", "error")
  } finally {
    if (loadingModal) {
      loadingModal.style.display = "none"
    }
  }
}

// Update AI tasks display on dashboard
function updateAITasksDisplay(tasks) {
  const container = document.getElementById("aiTasksContainer")
  if (!container) return

  if (tasks.length === 0) {
    container.innerHTML = `
            <div class="ai-empty-state">
                <i class="fas fa-robot"></i>
                <h3>No AI tasks yet</h3>
                <p>Generate personalized wellness tasks based on your mood patterns!</p>
            </div>
        `
    return
  }

  const tasksHTML = tasks
    .map(
      (task) => `
        <div class="ai-task-card">
            <div class="ai-badge">
                <i class="fas fa-robot"></i>
                AI Generated
            </div>
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <div class="task-meta">
                <span class="task-category">${task.category}</span>
                <span class="task-priority priority-${task.priority}">${task.priority}</span>
            </div>
            ${
              task.mood_benefit
                ? `
                <div class="mood-benefit">
                    <i class="fas fa-lightbulb"></i>
                    ${task.mood_benefit}
                </div>
            `
                : ""
            }
            <button class="btn btn-sm btn-success" onclick="completeTask(${task.id})">
                <i class="fas fa-check"></i>
                Complete Task
            </button>
        </div>
    `,
    )
    .join("")

  container.innerHTML = `<div class="ai-tasks-grid">${tasksHTML}</div>`
}

// Task completion toggle
async function toggleTaskCompletion(taskId) {
  try {
    const response = await fetch(`/toggle_task/${taskId}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    })

    const data = await response.json()

    if (data.success) {
      if (data.completed && data.coins_earned > 0) {
        showNotification(`Task completed! You earned ${data.coins_earned} Happy Coins!`, "success")

        // Update coins display
        const coinsDisplay = document.querySelector(".happy-coins span")
        if (coinsDisplay) {
          const currentCoins = Number.parseInt(coinsDisplay.textContent)
          coinsDisplay.textContent = currentCoins + data.coins_earned
        }
      }

      // Refresh the page to update task display
      setTimeout(() => {
        window.location.reload()
      }, 1000)
    } else {
      showNotification("Failed to update task", "error")
    }
  } catch (error) {
    console.error("Error toggling task:", error)
    showNotification("Failed to update task", "error")
  }
}

// Complete task (for AI tasks on dashboard)
async function completeTask(taskId) {
  await toggleTaskCompletion(taskId)
}

// Initialize page-specific functionality
document.addEventListener("DOMContentLoaded", () => {
  // Initialize timer display
  updateMeditationDisplay()

  // Initialize grounding exercise
  if (document.getElementById("step1")) {
    resetGrounding()
  }

  // Initialize mood chart
  createMoodChart()
})
