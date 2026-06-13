
<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <title>Songho_ligne</title>

    <style>
        body {
           font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
           background-color: bisque;
           display: flex;
           flex-direction: column;
           align-items: center;
           margin: 0%;
           padding: 20px;
        }

        h1 {
            color: brown;
        }

        #select-role-container {
            background: white;
            padding: 10px;
            border-radius: 8px;
            margin-bottom: 20px;
            font-size: 1.1rem;
            font-weight: bold;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            width: 580px;
            text-align: center;
        }

        #role {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            padding: 5px 10px;
            font-size: 1rem;
            border-radius: 4px;
            border: 1px solid #ccc;
            cursor: pointer;
        }

        #info-jeu {
            display: flex;
            justify-content: space-around;
            width: 600px;
            margin-bottom: 20px;
            font-size: 1.2rem;
            font-weight: bold;
            background: white;
            padding: 10px;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }

        #message {
            color: rgb(154, 148, 2);
        }

        #plateau {
            background-color: rgb(62, 27, 2);
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 20px rgba(0, 0, 0, 0.3);
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-bottom: 20px;
        }

        .rangee {
            display: grid;
            grid-template-columns: repeat(7,70px);
            gap: 15px;
        }

        .case {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            border: none;
            background-color: blanchedalmond;
            color: white;
            font-size: 1.5rem;
            font-weight: bold;
            cursor: pointer;
            box-shadow: inset 0 5px 10px rgba(0, 0, 0, 0.6);
            transition: transform 0.2s, background-color 0.2s;
        }

        .case.nord {border: 2px solid #e74c3c;}
        .case.sud {border: 2px solid #718815;}

        #btn-recommencer {
            padding: 10px 20px;
            font-size: 1rem;
            background-color: rgb(46, 27, 1);
            color: white;
            border: none;
            border-radius: 5px;
            cursor: pointer;
        }
    </style>
</head>
<body>

    <h1>Jeu de Songho</h1>

    <div id="select-role-container">
        <label for="role">Attribuer ce navigateur au : </label>
        <select id="role">
            <option value="SUD">Joueur SUD</option>
            <option value="NORD">Joueur NORD</option>
        </select>
    </div>

    <div id="info-jeu">
        <div class="score">Score Nord:<span id="score-nord">0</span></div>
        <div id="message"> Tour du joueur:<span id="tour">Sud</span></div>
        <div class="score">Score Sud:<span id="score-sud">0</span></div>
    </div> 

    <br>
    <br>
    <br>

    <div id="plateau">
        <div class="rangee" id="Nord">
            <button class="case nord" data-index="0" data-camp="nord">5</button>
            <button class="case nord" data-index="1" data-camp="nord">5</button>
            <button class="case nord" data-index="2" data-camp="nord">5</button>
            <button class="case nord" data-index="3" data-camp="nord">5</button>
            <button class="case nord" data-index="4" data-camp="nord">5</button>
            <button class="case nord" data-index="5" data-camp="nord">5</button>
            <button class="case nord" data-index="6" data-camp="nord">5</button>
        </div>
        <div class="rangee" id="Sud">
            <button class="case sud" data-index="13" data-camp="sud">5</button>
            <button class="case sud" data-index="12" data-camp="sud">5</button>
            <button class="case sud" data-index="11" data-camp="sud">5</button>
            <button class="case sud" data-index="10" data-camp="sud">5</button>
            <button class="case sud" data-index="9" data-camp="sud">5</button>
            <button class="case sud" data-index="8" data-camp="sud">5</button>
            <button class="case sud" data-index="7" data-camp="sud">5</button>
        </div>
    </div>

    <br>
    <br>

    <button id="btn-recommencer">Recommencer</button>

    <script src="songo.js"></script>

</body>
</html>