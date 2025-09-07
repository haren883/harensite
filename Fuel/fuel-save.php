<?php
$db = new SQLite3('fuel.db');
$data = json_decode(file_get_contents('php://input'), true);

$stmt = $db->prepare('INSERT INTO fuel_records (couponNum, name, fuelType, fuel, dieselLitre, bike, bill, licence, month, date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)');
$stmt->bindValue(1, $data['couponNum']);
$stmt->bindValue(2, $data['name']);
$stmt->bindValue(3, $data['fuelType']);
$stmt->bindValue(4, $data['fuel']);
$stmt->bindValue(5, $data['dieselLitre']);
$stmt->bindValue(6, $data['bike']);
$stmt->bindValue(7, $data['bill']);
$stmt->bindValue(8, $data['licence']);
$stmt->bindValue(9, $data['month']);
$stmt->bindValue(10, $data['date']);
$stmt->execute();

echo json_encode(['success' => true]);
?>

<script>
// JS बाट PHP मा POST गर्ने
fetch('fuel-save.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(record)
}).then(res => res.json()).then(data => {
    if(data.success) alert('DB मा सुरक्षित भयो!');
});
</script>