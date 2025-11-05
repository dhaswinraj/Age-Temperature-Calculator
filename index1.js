    function calculateAge() {
      const start = document.getElementById("startDate").value;
      const end = document.getElementById("endDate").value;
      const result = document.getElementById("result");

      if (!start || !end) {
        result.innerText = "Please enter both dates.";
        return;
      }

      const startDate = new Date(start);
      const endDate = new Date(end);

      if (endDate < startDate) {
        result.innerText = "End date must be after start date.";
        return;
      }
      let startDay = startDate.getDate();
      let startMonth = startDate.getMonth() + 1;
      let startYear = startDate.getFullYear();

      let endDay = endDate.getDate();
      let endMonth = endDate.getMonth() + 1;
      let endYear = endDate.getFullYear();

      const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

      if ((endYear % 4 === 0 && endYear % 100 !== 0) || (endYear % 400 === 0)) {
        monthDays[1] = 29;
      }

      if (endDay < startDay) {
        endDay += monthDays[(endMonth - 2 + 12) % 12];
        endMonth--;
      }
      if (endMonth < startMonth) {
        endMonth += 12;
        endYear--;
      }

      const diffDay = endDay - startDay;
      const diffMonth = endMonth - startMonth;
      const diffYear = endYear - startYear;

      result.innerText = `Age: ${diffYear} years, ${diffMonth} months, ${diffDay} days`;
    }
  
      function convertTemp() {
      const choice = parseInt(document.getElementById("choice").value);
      const value = parseFloat(document.getElementById("value").value);
      const output = document.getElementById("output");

      if (isNaN(value)) {
        output.innerText = "Please enter a valid temperature.";
        return;
      }

      let result;

      switch (choice) {
        case 1: result = (value * 9/5) + 32; output.innerText = `${value}°C = ${result.toFixed(2)}°F`; break;
        case 2: result = (value - 32) * 5/9; output.innerText = `${value}°F = ${result.toFixed(2)}°C`; break;
        case 3: result = value + 273.15; output.innerText = `${value}°C = ${result.toFixed(2)}K`; break;
        case 4: result = value - 273.15; output.innerText = `${value}K = ${result.toFixed(2)}°C`; break;
        case 5: result = (value - 32) * 5/9 + 273.15; output.innerText = `${value}°F = ${result.toFixed(2)}K`; break;
        case 6: result = (value - 273.15) * 9/5 + 32; output.innerText = `${value}K = ${result.toFixed(2)}°F`; break;
        default: output.innerText = "Invalid choice.";
      }
    }