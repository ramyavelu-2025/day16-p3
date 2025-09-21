    function processOrder() {
      let openHours = document.getElementById("openHours").value === "true";
      let totalAmount = parseFloat(document.getElementById("totalAmount").value);
      let menuChoice = parseInt(document.getElementById("menuItem").value);
      let deliveryLocation = document.getElementById("deliveryLocation").value;

      let output = "";

      // 1. if – Check if restaurant is open
      if (!openHours) {
        document.getElementById("resultBox").innerHTML = "❌ Restaurant is closed.";
        return;
      }
      output += "✅ Restaurant is open<br>";

      // 2. if...else – Delivery charge
      let deliveryCharge = (totalAmount >= 1000) ? 0 : 50;
      output += (deliveryCharge === 0) 
        ? "🚚 Free Delivery<br>" 
        : "🚚 Delivery Charge: ₹50<br>";

      // 3. if...else if...else – Preparation time
      let prepTime;
      if (totalAmount >= 2000) {
        prepTime = "45 minutes";
      } else if (totalAmount >= 1000) {
        prepTime = "30 minutes";
      } else {
        prepTime = "20 minutes";
      }
      output += `⏱️ Preparation Time: ${prepTime}<br>`;

      // 4. switch – Menu item selection
      let selectedItem;
      switch (menuChoice) {
        case 1: selectedItem = "Pizza"; break;
        case 2: selectedItem = "Burger"; break;
        case 3: selectedItem = "Pasta"; break;
        case 4: selectedItem = "Salad"; break;
        default: selectedItem = "Invalid Choice";
      }
      output += `🍽️ Item Ordered: ${selectedItem}<br>`;

      // 5. ternary – Delivery speed
      let deliverySpeed = (deliveryLocation === "nearby") 
        ? "Fast Delivery 🚴" 
        : "Normal Delivery 🚚";
      output += deliverySpeed + "<br>";

      // 6. logical operators – Italian Combo offer
      if (selectedItem === "Pizza" || selectedItem === "Pasta") {
        output += "🎉 Italian Combo Offer Applied!<br>";
      }

      document.getElementById("resultBox").innerHTML = output;
    }