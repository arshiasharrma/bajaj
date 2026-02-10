const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;


function getFibonacci(n) {
  const res = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
}

function isPrime(num) {
  if (num <= 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}



app.get("/health", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "arshia1541.be23@chitkara.edu.in"
  });
});



app.post("/bfhl", (req, res) => {
  try {
    const body = req.body;
    const key = Object.keys(body)[0];

    
    if (key === "fibonacci") {
      const n = body.fibonacci;

      if (!Number.isInteger(n) || n < 0) {
        return res.status(400).json({ is_success: false });
      }

      return res.status(200).json({
        is_success: true,
        official_email: "arshia1541.be23@chitkara.edu.in",
        data: getFibonacci(n)
      });
    }

    if (key === "prime") {
      const arr = body.prime;
      if (!Array.isArray(arr)) {
        return res.status(400).json({ is_success: false });
      }

      return res.status(200).json({
        is_success: true,
        official_email: "arshia1541.be23@chitkara.edu.in",
        data: arr.filter(isPrime)
      });
    }

 
    if (key === "even") {
      const arr = body.even;
      if (!Array.isArray(arr)) {
        return res.status(400).json({ is_success: false });
      }

      return res.status(200).json({
        is_success: true,
        official_email: "arshia1541.be23@chitkara.edu.in",
        data: arr.filter(n => typeof n === "number" && n % 2 === 0)
      });
    }

 
    if (key === "odd") {
      const arr = body.odd;
      if (!Array.isArray(arr)) {
        return res.status(400).json({ is_success: false });
      }

      return res.status(200).json({
        is_success: true,
        official_email: "arshia1541.be23@chitkara.edu.in",
        data: arr.filter(n => typeof n === "number" && n % 2 !== 0)
      });
    }


    if (key === "strings") {
      const arr = body.strings;
      if (!Array.isArray(arr)) {
        return res.status(400).json({ is_success: false });
      }

      const lowercase = arr.filter(s => /^[a-z]+$/.test(s));
      const uppercase = arr.filter(s => /^[A-Z]+$/.test(s));
      const numbers = arr.filter(s => /^[0-9]+$/.test(s));
      const special = arr.filter(s => /^[^a-zA-Z0-9]+$/.test(s));

      return res.status(200).json({
        is_success: true,
        official_email: "arshia1541.be23@chitkara.edu.in",
        lowercase,
        uppercase,
        numbers,
        special,
        concat_string: arr.join("")
      });
    }

    return res.status(400).json({ is_success: false });

  } catch (err) {
    return res.status(500).json({ is_success: false });
  }
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});