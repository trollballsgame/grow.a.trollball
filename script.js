let money = 20
let time = 60
let currentStock = {}
let itemElements = {}
let currentEvent = null
let eventTimeLeft = 0

const grows = [
    { name: "jason", price: 10, value: 15, sellchance: 1,    color: "#000000", delay: 2.5, minamount: 1,  maxamount: 15 },
    { name: "loopy", price: 30, value: 35, sellchance: 0.75, color: "#444444", delay: 3,   minamount: 2,  maxamount: 10 },
    { name: "XO",    price: 50, value: 55, sellchance: 0.65, color: "#4287f5", delay: 4.5, minamount: 1,  maxamount: 7 },
    { name: "blowerguy",  price: 120, value: 150, sellchance: 0.55, color: "#00ff00", delay: 6,   minamount: 1, maxamount: 5 },
    { name: "Stat1k",     price: 300, value: 375, sellchance: 0.35, color: "#aa00ff", delay: 8,   minamount: 1, maxamount: 3 },
    { name: "bloodington", price: 500, value: 700, sellchance: 0.25, color: "#8b0000", delay: 10, minamount: 1, maxamount: 2 },
    { name: "guardian Σ",  price: 800, value: 1200,sellchance: 0.2,  color: "#777777", delay: 12, minamount: 1, maxamount: 1 },
    { name: "goban",    price: 200, value: 250, sellchance: 0.4,  color: "#ffaa00", delay: 7,   minamount: 1, maxamount: 4 },
    { name: "darnel",   price: 350, value: 500, sellchance: 0.3,  color: "#005577", delay: 9,   minamount: 1, maxamount: 2 },
    { name: "frowned",      price: 150, value: 200, sellchance: 0.5,  color: "#ff77ff", delay: 6,  minamount: 1, maxamount: 5 },
    { name: "bot",         price: 250, value: 325, sellchance: 0.45, color: "#00ccff", delay: 7.5, minamount: 1, maxamount: 4 },
    { name: "bot jason", price: 300, value: 325, sellchance: 0.35, color: "#000000", delay: 45, minamount: 1, maxamount: 5 },
    { name: "glitch",       price: 1000, value: 1500, sellchance: 0.15, color: "#800080", delay: 60, minamount: 1, maxamount: 1 },
    { name: "pbby glitch",  price: 1500, value: 2200, sellchance: 0.1,  color: "#550055", delay: 62, minamount: 1, maxamount: 1 },
    { name: "archa",        price: 2000, value: 3000, sellchance: 0.08, color: "#ffff00", delay: 64, minamount: 1, maxamount: 1 },
    { name: "⍺", price: 3250, value: 3000, sellchance: 0.25, color: "#fff000", delay: Math.floor((Math.random() * 5) + 3), minamount: 1, maxamount: 23 },
];

const events = [
    {
        name: "Market Boom!",
        description: "All items sell for 50% more!",
        type: "positive",
        duration: 15,
        effect: { valueMultiplier: 1.5 }
    },
    {
        name: "Supply Shortage",
        description: "All item availability reduced by 50%",
        type: "negative", 
        duration: 20,
        effect: { stockMultiplier: 0.5 }
    },
    {
        name: "Economic Crash",
        description: "All items worth 25% less",
        type: "negative",
        duration: 25,
        effect: { valueMultiplier: 0.75 }
    },
    {
        name: "Fast Trade Day",
        description: "All processing times cut in half!",
        type: "positive",
        duration: 18,
        effect: { delayMultiplier: 0.5 }
    },
    {
        name: "Rare Item Festival",
        description: "Rare items more likely to appear!",
        type: "positive",
        duration: 30,
        effect: { rareBoost: true }
    },
    {
        name: "Price Inflation",
        description: "All items cost 25% more to buy",
        type: "negative",
        duration: 20,
        effect: { priceMultiplier: 1.25 }
    },
    {
        name: "Lucky Day",
        description: "Higher chance of finding items!",
        type: "positive",
        duration: 22,
        effect: { availabilityBoost: 0.3 }
    },
    {
        name: "Slow Markets",
        description: "Processing takes 25% longer",
        type: "negative",
        duration: 15,
        effect: { delayMultiplier: 1.25 }
    },
    {
        name: "Clearance Sale",
        description: "All items cost 30% less!",
        type: "positive",
        duration: 12,
        effect: { priceMultiplier: 0.7 }
    },
    {
        name: "Market Volatility",
        description: "Random price swings on all items!",
        type: "neutral",
        duration: 25,
        effect: { volatility: true }
    },
    {
        name: "Double Drop",
        description: "Chance to get 2 of each item!",
        type: "positive",
        duration: 20,
        effect: { doubleChance: 0.4 }
    },
    {
        name: "System Glitch",
        description: "Glitch items appear more often!",
        type: "neutral",
        duration: 15,
        effect: { glitchBoost: true }
    }
];

function createElement(element) {
    return document.createElement(element)
}

function triggerRandomEvent() {
    // 35% chance per cycle to trigger an event
    if (Math.random() < 0.35) {
        currentEvent = events[Math.floor(Math.random() * events.length)]
        eventTimeLeft = currentEvent.duration
        console.log(`🎯 EVENT TRIGGERED: ${currentEvent.name} - ${currentEvent.description} (${eventTimeLeft}s)`)
        
        // Create event notification if running in browser
        if (typeof document !== 'undefined') {
            displayEventNotification()
        }
    }
}

function displayEventNotification() {
    // Remove existing event display
    const existingEvent = document.getElementById('eventNotification')
    if (existingEvent) {
        existingEvent.remove()
    }
    
    // Create new event notification
    const eventDiv = createElement('div')
    eventDiv.id = 'eventNotification'
    eventDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getEventColor()};
        color: white;
        padding: 15px;
        border-radius: 8px;
        font-weight: bold;
        z-index: 1000;
        border: 2px solid ${getEventBorderColor()};
        max-width: 300px;
        animation: slideIn 0.5s ease-out;
    `
    
    eventDiv.innerHTML = `
        <div style="font-size: 18px;">🔥 ${currentEvent.name}</div>
        <div style="font-size: 14px; margin-top: 5px;">${currentEvent.description}</div>
        <div style="font-size: 12px; margin-top: 5px;">Duration: ${eventTimeLeft}s</div>
    `
    
    document.body.appendChild(eventDiv)
}

function getEventColor() {
    switch(currentEvent.type) {
        case 'positive': return 'linear-gradient(45deg, #44ff44, #66ff66)'
        case 'negative': return 'linear-gradient(45deg, #ff4444, #ff6666)'
        default: return 'linear-gradient(45deg, #4488ff, #6699ff)'
    }
}

function getEventBorderColor() {
    switch(currentEvent.type) {
        case 'positive': return '#22ff22'
        case 'negative': return '#ff2222'
        default: return '#2266ff'
    }
}

function updatetext() {
    const moneydisplay = document.getElementById("moneydisplay")
    const timedisplay = document.getElementById("timedisplay")
    
    if (moneydisplay) moneydisplay.textContent = `money: $${money} shobs`
    if (timedisplay) timedisplay.textContent = `time: ${time}${currentEvent ? ` | EVENT: ${currentEvent.name} (${eventTimeLeft}s)` : ''}`
}

function applyEventEffects(grow) {
    let modifiedGrow = { ...grow }
    
    if (currentEvent && eventTimeLeft > 0) {
        const effect = currentEvent.effect
        
        // Value multiplier
        if (effect.valueMultiplier) {
            modifiedGrow.value = Math.floor(grow.value * effect.valueMultiplier)
        }
        
        // Price multiplier
        if (effect.priceMultiplier) {
            modifiedGrow.price = Math.floor(grow.price * effect.priceMultiplier)
        }
        
        // Delay multiplier
        if (effect.delayMultiplier) {
            modifiedGrow.delay = grow.delay * effect.delayMultiplier
        }
        
        // Availability boost
        if (effect.availabilityBoost) {
            modifiedGrow.sellchance = Math.min(1, grow.sellchance + effect.availabilityBoost)
        }
        
        // Rare item boost
        if (effect.rareBoost && grow.sellchance < 0.3) {
            modifiedGrow.sellchance = Math.min(1, grow.sellchance + 0.4)
        }
        
        // Glitch boost
        if (effect.glitchBoost && grow.name.includes('glitch')) {
            modifiedGrow.sellchance = Math.min(1, grow.sellchance + 0.5)
            modifiedGrow.maxamount = Math.min(10, grow.maxamount + 2)
        }
        
        // Volatility - random price changes
        if (effect.volatility) {
            const volatilityMultiplier = 0.7 + Math.random() * 0.6 // 0.7x to 1.3x
            modifiedGrow.price = Math.floor(grow.price * volatilityMultiplier)
            modifiedGrow.value = Math.floor(grow.value * volatilityMultiplier)
        }
    }
    
    return modifiedGrow
}

function clearDisplay() {
    // Remove all existing item elements
    Object.values(itemElements).forEach(elements => {
        if (elements.h1 && elements.h1.parentNode) {
            elements.h1.parentNode.removeChild(elements.h1)
        }
        if (elements.button && elements.button.parentNode) {
            elements.button.parentNode.removeChild(elements.button)
        }
    })
    itemElements = {}
}

function display() {
    clearDisplay()
    
    grows.forEach(grow => {
        const modifiedGrow = applyEventEffects(grow)
        
        let isAvailable = Math.random() <= modifiedGrow.sellchance
        let baseAmount = isAvailable ? Math.floor(Math.random() * (modifiedGrow.maxamount - grow.minamount + 1)) + grow.minamount : 0
        
        // Apply stock multiplier from events
        let amount = baseAmount
        if (currentEvent && currentEvent.effect.stockMultiplier) {
            amount = Math.max(1, Math.floor(baseAmount * currentEvent.effect.stockMultiplier))
        }
        
        // Double drop chance
        if (currentEvent && currentEvent.effect.doubleChance && Math.random() < currentEvent.effect.doubleChance) {
            amount *= 2
            console.log(`🎲 Double drop for ${grow.name}! Amount: ${amount}`)
        }
        
        currentStock[grow.name] = amount
        
        let h1 = createElement("h1")
        let button = createElement("button")
        h1.style.color = grow.color
        
        // Show modifications from events
        let displayText = `${grow.name} (${amount} available)`
        if (modifiedGrow.price !== grow.price) {
            displayText += ` | Price: $${modifiedGrow.price} (was $${grow.price})`
        } else {
            displayText += ` | Price: $${modifiedGrow.price}`
        }
        
        if (modifiedGrow.value !== grow.value) {
            displayText += ` → $${modifiedGrow.value} (was $${grow.value})`
        } else {
            displayText += ` → $${modifiedGrow.value}`
        }
        
        if (modifiedGrow.delay !== grow.delay) {
            displayText += ` | Time: ${modifiedGrow.delay}s (was ${grow.delay}s)`
        }
        
        h1.innerHTML = displayText
        button.innerHTML = `buy for $${modifiedGrow.price}`
        
        // Store references to elements
        itemElements[grow.name] = { h1: h1, button: button }
        
        if(isAvailable && amount > 0){
            button.disabled = false
        } else {
            button.disabled = true
            button.innerHTML = amount > 0 ? "not available" : "sold out"
        }
        
        button.onclick = function(){
            if(money >= modifiedGrow.price && currentStock[grow.name] > 0){
                money -= modifiedGrow.price
                currentStock[grow.name]--
                updatetext()
                
                // Update display
                let newDisplayText = `${grow.name} (${currentStock[grow.name]} available)`
                if (modifiedGrow.price !== grow.price) {
                    newDisplayText += ` | Price: $${modifiedGrow.price} (was $${grow.price})`
                } else {
                    newDisplayText += ` | Price: $${modifiedGrow.price}`
                }
                
                if (modifiedGrow.value !== grow.value) {
                    newDisplayText += ` → $${modifiedGrow.value} (was $${grow.value})`
                } else {
                    newDisplayText += ` → $${modifiedGrow.value}`
                }
                
                h1.innerHTML = newDisplayText
                
                // Disable button if no stock left
                if(currentStock[grow.name] <= 0){
                    button.disabled = true
                    button.innerHTML = "sold out"
                }
                
                console.log(`💰 Bought ${grow.name} for $${modifiedGrow.price}, will sell for $${modifiedGrow.value} in ${modifiedGrow.delay}s`)
                
                setTimeout(() => {
                    money += modifiedGrow.value
                    updatetext()
                    console.log(`💸 Sold ${grow.name} for $${modifiedGrow.value}`)
                }, modifiedGrow.delay * 1000);
            }
        }
        
        if (typeof document !== 'undefined') {
            document.body.appendChild(h1)
            document.body.appendChild(button)
        }
    });
}

// Main game loop
const setime = setInterval(() => {
    if(time > 0){
        time--
        if (eventTimeLeft > 0) {
            eventTimeLeft--
            if (eventTimeLeft <= 0) {
                console.log(`⏰ Event "${currentEvent.name}" has ended!`)
                currentEvent = null
                // Update event notification
                const eventNotification = document.getElementById('eventNotification')
                if (eventNotification) {
                    eventNotification.remove()
                }
                display() // Refresh display when event ends
            } else {
                // Update event notification countdown
                const eventNotification = document.getElementById('eventNotification')
                if (eventNotification) {
                    eventNotification.innerHTML = `
                        <div style="font-size: 18px;">🔥 ${currentEvent.name}</div>
                        <div style="font-size: 14px; margin-top: 5px;">${currentEvent.description}</div>
                        <div style="font-size: 12px; margin-top: 5px;">Duration: ${eventTimeLeft}s</div>
                    `
                }
            }
        }
    } else {
        time = 60
        triggerRandomEvent()
        display()
        console.log("🔄 New market cycle started!")
    }
    updatetext()
}, 1 * 1000);

// Initialize the game
console.log("Trading Game with Events Started!")
console.log("Watch console for event notifications and trading updates!")
display()
updatetext()