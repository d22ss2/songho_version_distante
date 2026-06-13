
<?php
header('Content-Type: application/json');

$fichier = 'partie.json';

if (!file_exists($fichier)) {
    $etatInitial = [
        'plateau' => [5,5,5,5,5,5,5, 5,5,5,5,5,5,5],
        'scoreNord' => 0,
        'scoreSud' => 0,
        'tour' => 'SUD',
        'jeuActif' => true
    ];
    file_put_contents($fichier, json_encode($etatInitial));
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo file_get_contents($fichier);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $donneesRecues = json_decode(file_get_contents('php://input'), true);
    if ($donneesRecues) {
        file_put_contents($fichier, json_encode($donneesRecues));
        echo json_encode(["status" => "success"]);
    } else {
        echo json_encode(["status" => "error"]);
    }
    exit;
}
?>