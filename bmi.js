 function toggleHeightInputs() {
      const type = document.getElementById("heightType").value;
      const cmBox = document.getElementById("heightCmBox");
      const ftInBox = document.getElementById("heightFtInBox");

      if (type === "cm") {
        cmBox.style.display = "block";
        ftInBox.style.display = "none";
      } else {
        cmBox.style.display = "none";
        ftInBox.style.display = "flex";
      }
    }

    function calculateBMI() {
      const weight = parseFloat(document.getElementById("weight").value);
      const weightUnit = document.getElementById("weightUnit").value;

      const heightType = document.getElementById("heightType").value;

      let heightMeters;

      if (heightType === "cm") {
        const heightCm = parseFloat(document.getElementById("heightCm").value);
        if (!heightCm || heightCm <= 0) {
          alert("Enter valid height in cm.");
          return;
        }
        heightMeters = heightCm / 100;
      } else {
        const ft = parseFloat(document.getElementById("heightFt").value);
        const inch = parseFloat(document.getElementById("heightIn").value);
        if (!ft || ft <= 0) {
          alert("Enter valid height in feet.");
          return;
        }
        const totalInch = (ft * 12) + (inch || 0);
        heightMeters = totalInch * 0.0254;
      }

      if (!weight || weight <= 0) {
        alert("Enter valid weight.");
        return;
      }

      let weightKg = weight;
      if (weightUnit === "lbs") weightKg = weight * 0.453592;

      const bmi = (weightKg / (heightMeters * heightMeters)).toFixed(1);

      let status = "";
      let color = "cyan";

      if (bmi < 18.5) {
        status = "Underweight";
        color = "#ffd700";
      } else if (bmi < 25) {
        status = "Normal Weight";
        color = "#00ff9d";
      } else if (bmi < 30) {
        status = "Overweight";
        color = "#ff9800";
      } else {
        status = "Obese";
        color = "#ff3b3b";
      }

      document.getElementById("bmiValue").textContent = bmi;
      document.getElementById("bmiValue").style.color = color;
      document.getElementById("bmiStatus").textContent = status;
      document.getElementById("bmiStatus").style.color = color;

      document.getElementById("resultBox").style.display = "block";
    }