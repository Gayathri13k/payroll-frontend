
export const handleInputKeyDown = (event, type) => {
    const key = event.key;
 
    const controlKeys = [
      "Backspace",
      "Tab",
      "ArrowLeft",
      "ArrowRight",
      "ArrowUp",
      "ArrowDown",
      "Delete",
      "Home",
      "End",
    ];
 
    let isValid = false;
 
    switch (type) {
      case "alpha":
        isValid = /^[a-zA-Z]$/.test(key);
        break;
      case "alphanumeric":
        isValid = /^[a-zA-Z0-9]$/.test(key);
        break;
      case "email":
        isValid = /^[a-zA-Z0-9@._\-+]$/.test(key);
        break;
      case "numeric":
        isValid = /^[0-9]$/.test(key);
        break;
      case "address":
        isValid = /^[a-zA-Z0-9\s.,\-#/&()]$/.test(key);
        break;
      case "mobile":
        const inputValue = event.target.value;
        if (inputValue.length === 0) {
          isValid = /^[6-9]$/.test(key); // Only 6–9 allowed at start
        } else {
          isValid = /^[0-9]$/.test(key);
        }
        break;




    // ✅ PAN (Format: 5 letters + 4 digits + 1 letter)
    case "pan":
      isValid = /^[A-Z0-9]$/.test(key.toUpperCase()); // Only uppercase alphanumeric
      break;

    // ✅ PF (Typical: 2 letters + 3 letters + 7 digits + 3 digits)
    // Example: TNMAS1234567001 — restrict to alphanumeric and uppercase
    case "pf":
      isValid = /^[A-Z0-9]$/.test(key.toUpperCase());
      break;


      
      default:
        isValid = true; // allow everything by default
    }
 
    if (!isValid && !controlKeys.includes(key)) {
      event.preventDefault();
    }
  };