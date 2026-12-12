
// CalculatorBasket - Meter to Feet Calculator
// Standalone JavaScript conversion utility
// No external dependencies required.

function metersToFeet(meters) {
    if (!Number.isFinite(meters) || meters < 0) {
        throw new Error("Enter a valid non-negative length.");
    }

    return meters / 0.3048;
}

function feetToMeters(feet) {
    if (!Number.isFinite(feet) || feet < 0) {
        throw new Error("Enter a valid non-negative length.");
    }

    return feet * 0.3048;
}

// Usage examples
console.log("1 meter =", metersToFeet(1).toFixed(5), "feet");
console.log("2 meters =", metersToFeet(2).toFixed(5), "feet");
console.log("10 meters =", metersToFeet(10).toFixed(5), "feet");
console.log("10 feet =", feetToMeters(10).toFixed(4), "meters");

// Export functions for Node.js projects
if (typeof module !== "undefined" && module.exports) {
    module.exports = { metersToFeet, feetToMeters };
}
