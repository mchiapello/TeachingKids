// Sostituisce il server dell'app originale (Python): domande, punteggi e premi
// sono calcolati qui e i progressi restano nel browser.
const Dati = (() => {
    const CHIAVE = 'ragazzi-tabelline';
    const nuovo = () => ({
        planets_unlocked: [], coins: 0, xp: 0, level: 1, badges: [],
        streak_days: 0, longest_streak: 0, last_practice_date: null,
        srs: {}, fatti: {}
    });
    let memoria = nuovo();   // usata se il browser non permette di salvare

    function load() {
        try { return { ...nuovo(), ...JSON.parse(localStorage.getItem(CHIAVE)) }; }
        catch (e) { return memoria; }
    }
    function save(stato) {
        memoria = stato;
        try { localStorage.setItem(CHIAVE, JSON.stringify(stato)); } catch (e) {}
    }

    // data locale AAAA-MM-GG, spostata di un certo numero di giorni
    function giorno(spostamento = 0) {
        const d = new Date();
        d.setDate(d.getDate() + spostamento);
        return [d.getFullYear(), d.getMonth() + 1, d.getDate()]
            .map(n => String(n).padStart(2, '0')).join('-');
    }

    function striscia() {
        const s = load();
        return s.last_practice_date >= giorno(-1) ? s.streak_days : 0;
    }

    function mappa() {
        return Object.fromEntries(Object.entries(load().fatti).map(([k, f]) =>
            [k, { ...f, accuracy: Math.round(f.correct / f.attempts * 1000) / 10 }]));
    }

    return { load, save, giorno, striscia, mappa, azzera: () => save(nuovo()) };
})();

const API = (() => {
    const ORDINE = [2, 5, 10, 3, 4, 6, 9, 7, 8];
    const MEDAGLIE = {
    "moltiplicazioni:first_contact":  "Primo Contatto",
    "moltiplicazioni:master_x2":      "Maestro del ×2",
    "moltiplicazioni:master_x5":      "Maestro del ×5",
    "moltiplicazioni:master_x10":     "Maestro del ×10",
    "moltiplicazioni:master_x3":      "Maestro del ×3",
    "moltiplicazioni:master_x4":      "Maestro del ×4",
    "moltiplicazioni:master_x6":      "Maestro del ×6",
    "moltiplicazioni:master_x9":      "Maestro del ×9",
    "moltiplicazioni:master_x7":      "Maestro del ×7",
    "moltiplicazioni:master_x8":      "Maestro del ×8",
    "moltiplicazioni:galaxy_explorer": "Esploratore Galattico",
    "moltiplicazioni:perfect_session": "Sessione Perfetta",
    "moltiplicazioni:speed_demon":     "Demone della Velocità",
    "moltiplicazioni:comeback_kid":    "Comeback Kid",
    "moltiplicazioni:seven_day_streak": "Striscia di 7 Giorni",
    "moltiplicazioni:perfect_mission": "Missione Perfetta",
};

    const caso = n => Math.floor(Math.random() * n);
    function mescola(lista) {
        const a = [...lista];
        for (let i = a.length - 1; i > 0; i--) {
            const j = caso(i + 1);
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }
    const domanda = (a, b) => ({ multiplicand: a, multiplier: b });
    const tabellina = t => Array.from({ length: 10 }, (_, i) => domanda(t, i + 1));

    function genera(mode, table, opzioni) {
        if (mode === 'explorer') {
            const difficili = Array.from({ length: 5 }, () => domanda(table, 6 + caso(4)));
            return mescola([...tabellina(table), ...difficili]);
        }
        if (mode === 'boss_battle') {
            const pesi = [1, 2, 3, 4, 5, 6, 6, 7, 7, 7, 8, 8, 8, 9, 9, 10];
            return Array.from({ length: 20 }, () => domanda(table, pesi[caso(pesi.length)]));
        }
        if (mode === 'mission') {
            // prima le moltiplicazioni da ripassare oggi
            const daRipassare = Object.entries(Dati.load().srs)
                .filter(([k, v]) => k.startsWith(table + '_') && v.prossima <= Dati.giorno())
                .slice(0, 10)
                .map(([k]) => domanda(...k.split('_').map(Number)));
            return mescola([...daRipassare, ...mescola(tabellina(table)),
                            ...mescola(tabellina(table))].slice(0, 20));
        }
        if (mode === 'speedrun') {
            return mescola(Array.from({ length: 6 }, () => tabellina(table)).flat());
        }
        if (mode === 'galaxy_cup') {
            return mescola(ORDINE.flatMap(tabellina)).slice(0, 20);
        }
        // allenamento libero
        const quante = Math.max(1, Math.min(opzioni.num_questions || 10, 100));
        const tutte = (opzioni.tables || [table]).flatMap(tabellina);
        let scelte = [];
        while (scelte.length < quante) scelte = scelte.concat(mescola(tutte));
        return scelte.slice(0, quante);
    }

    // ripasso a intervalli (algoritmo SM-2)
    function ripasso(voce, qualita) {
        let { ef, reps, intervallo } = voce || { ef: 2.5, reps: 0, intervallo: 1 };
        if (qualita < 3) { reps = 0; intervallo = 1; }
        else {
            intervallo = reps === 0 ? 1 : reps === 1 ? 6 : Math.round(intervallo * ef);
            reps++;
        }
        ef = Math.max(1.3, ef + 0.1 - (5 - qualita) * (0.08 + (5 - qualita) * 0.02));
        return { ef, reps, intervallo, prossima: Dati.giorno(intervallo) };
    }

    let sessione = null;

    function rispondi(dati) {
        const { multiplicand: a, multiplier: b, user_answer, response_ms } = dati;
        const giusta = user_answer === a * b;
        sessione.risposte.push({ is_correct: giusta, response_ms });

        const s = Dati.load();
        const k = a + '_' + b;
        const fatto = s.fatti[k] || { attempts: 0, correct: 0 };
        s.fatti[k] = { attempts: fatto.attempts + 1, correct: fatto.correct + (giusta ? 1 : 0) };
        s.srs[k] = ripasso(s.srs[k], giusta ? (response_ms <= 5000 ? 4 : 3) : 1);
        Dati.save(s);

        return { correct: giusta, correct_ans: a * b,
                 coins_earned: giusta ? 3 : 0, xp_earned: giusta ? 5 : 0 };
    }

    function termina() {
        const { mode, table, risposte } = sessione;
        const total = risposte.length;
        const correct = risposte.filter(r => r.is_correct).length;
        const pct = total ? correct / total * 100 : 0;
        const score = { total, correct, score_pct: Math.round(pct * 10) / 10, passed: pct >= 80 };
        const s = Dati.load();
        const medaglie = new Set();
        const premio = nome => medaglie.add('moltiplicazioni:' + nome);

        if (correct >= 1) premio('first_contact');
        if (total && correct === total && ['explorer', 'boss_battle'].includes(mode)) premio('perfect_session');
        if (mode === 'mission' && total === 20 && correct === 20) premio('perfect_mission');
        if (mode === 'speedrun' && correct >= 15) premio('speed_demon');
        for (let i = 0; i + 6 <= total; i++) {
            const sei = risposte.slice(i, i + 6);
            if (sei.slice(0, 3).every(r => !r.is_correct) && sei.slice(3).every(r => r.is_correct)) premio('comeback_kid');
        }

        // vincendo la Boss Battle si conquista il pianeta e si apre il successivo
        let conquistato = null;
        if (mode === 'boss_battle' && score.passed) {
            premio('master_x' + table);
            if (!s.planets_unlocked.includes(table)) {
                s.planets_unlocked.push(table);
                conquistato = table;
            }
            if (ORDINE.every(t => s.planets_unlocked.includes(t))) premio('galaxy_explorer');
        }

        const reward = { correct, coins: correct * 3, xp: correct * 5,
                         badges_earned: [...medaglie], planet_unlocked: conquistato };
        s.coins += reward.coins;
        s.xp += reward.xp;
        s.level = Math.floor(s.xp / 100) + 1;
        s.badges = [...new Set([...s.badges, ...reward.badges_earned])];
        if (s.last_practice_date !== Dati.giorno()) {
            s.streak_days = s.last_practice_date === Dati.giorno(-1) ? s.streak_days + 1 : 1;
            s.longest_streak = Math.max(s.longest_streak, s.streak_days);
            s.last_practice_date = Dati.giorno();
        }
        Dati.save(s);
        return { score, reward, badge_names: MEDAGLIE };
    }

    // stessa forma delle chiamate al server usate dal gioco
    async function post(indirizzo, dati) {
        if (indirizzo.endsWith('/start')) {
            const domande = genera(dati.mode, dati.table, dati);
            sessione = { mode: dati.mode, table: dati.table, risposte: [] };
            return { session_id: 1, questions: domande };
        }
        return indirizzo.endsWith('/answer') ? rispondi(dati) : termina();
    }

    return { post };
})();
