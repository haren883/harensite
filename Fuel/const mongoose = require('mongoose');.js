<!DOCTYPE html>
<html lang="ne">
<head>
  <meta charset="UTF-8">
  <title>नगरपालिका इन्धन वितरण</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <nav>
    <ul>
      <li><a href="#" id="navEmployee">कर्मचारी</a></li>
      <li><a href="#" id="navFuel">इन्धन वितरण</a></li>
      <li><a href="#" id="navCoupon">कुपन अभिलेख</a></li>
    </ul>
  </nav>
  <h1>नगरपालिका इन्धन वितरण प्रणाली</h1>
  <section id="employeeSection">
    <h2>कर्मचारी थप्नुहोस्</h2>
    <form id="employeeForm">
      <input type="text" id="name" placeholder="नाम" required>
      <input type="text" id="department" placeholder="शाखा" required>
      <input type="text" id="designation" placeholder="पद" required>
      <button type="submit">थप्नुहोस्</button>
    </form>
    <ul id="employeeList"></ul>
  </section>
  <section id="fuelSection" style="display:none;">
    <h2>इन्धन वितरण</h2>
    <form id="fuelForm">
      <select id="employeeSelect"></select>
      <select id="fuelType">
        <option value="petrol">पेट्रोल (१० लिटर)</option>
        <option value="diesel">डिजेल</option>
      </select>
      <input type="number" id="quantity" placeholder="परिमाण (लिटर)" min="1" required>
      <button type="submit">वितरण गर्नुहोस्</button>
    </form>
    <ul id="fuelList"></ul>
  </section>
  <section id="couponSection" style="display:none;">
    <h2>कुपन अभिलेख</h2>
    <ul id="couponList"></ul>
  </section>
  <script src="app.js"></script>
</body>
</html>